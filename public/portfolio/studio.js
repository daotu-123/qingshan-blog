(() => {
  const projects = window.portfolioProjects || {};
  const keys = Object.keys(projects);
  if (!keys.length) return;

  const viewport = document.querySelector('#studio-viewport');
  const canvasItem = document.querySelector('#studio-canvas-item');
  const stageImg = document.querySelector('#studio-stage-img');
  const hudKicker = document.querySelector('#hud-kicker');
  const hudTitle = document.querySelector('#hud-title');
  const hudMeta = document.querySelector('#hud-meta');
  const hudViews = document.querySelector('#hud-views');
  const hudLink = document.querySelector('#hud-link');
  const selectEl = document.querySelector('#exhibit-select');
  const zoomReadout = document.querySelector('#zoom-readout');
  const lightsBtn = document.querySelector('#toggle-lights');
  const gridBtn = document.querySelector('#toggle-grid');
  const shelfBtn = document.querySelector('#toggle-shelf');
  const shelfEl = document.querySelector('#studio-shelf');

  let currentKey = new URLSearchParams(location.search).get('exhibit');
  if (!projects[currentKey]) currentKey = 'stag';
  let currentViewIndex = 0;

  let scale = 1;
  let tx = 0;
  let ty = 0;
  let dragging = false;
  let startX = 0;
  let startY = 0;

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  const applyTransform = () => {
    canvasItem.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
    if (zoomReadout) zoomReadout.textContent = `${Math.round(scale * 100)}%`;
  };

  const resetTransform = () => {
    scale = 1;
    tx = 0;
    ty = 0;
    applyTransform();
  };

  const getDisplayTitle = (key, proj) => proj.title;

  // Populate exhibit dropdown & shelf strip
  if (selectEl) {
    selectEl.innerHTML = keys.map((k, idx) => {
      const p = projects[k];
      return `<option value="${k}">${String(idx + 1).padStart(2, '0')} · ${p.shortTitle}</option>`;
    }).join('');
  }

  const renderShelf = () => {
    if (!shelfEl) return;
    shelfEl.innerHTML = keys.map((k, idx) => {
      const p = projects[k];
      const cover = p.tourViews?.[0] || p.cover;
      const cls = cover.type === 'photo' ? 'is-photo' : 'is-cad';
      return `<button class="exp-shelf-card${k === currentKey ? ' is-active' : ''}" type="button" data-shelf-key="${k}">
        <div class="exp-shelf-thumb ${cls}"><img src="${cover.src}" alt="${p.shortTitle}" loading="lazy"></div>
        <span>${String(idx + 1).padStart(2, '0')} / ${p.caseNumber?.split(' ')[1] || ''}</span>
        <strong>${p.shortTitle}</strong>
      </button>`;
    }).join('');
  };

  const renderExhibit = (key, viewIdx = 0) => {
    const proj = projects[key];
    if (!proj) return;
    currentKey = key;
    const views = proj.tourViews?.length ? proj.tourViews : [proj.cover];
    currentViewIndex = clamp(viewIdx, 0, views.length - 1);
    const activeView = views[currentViewIndex];

    resetTransform();

    stageImg.src = activeView.src;
    stageImg.alt = activeView.caption || proj.title;
    canvasItem.classList.toggle('is-photo', activeView.type === 'photo');
    canvasItem.classList.toggle('is-cad', activeView.type !== 'photo');

    const idx = keys.indexOf(key);
    hudKicker.textContent = `EXHIBIT ${String(idx + 1).padStart(2, '0')} / ${String(keys.length).padStart(2, '0')} · ${activeView.type === 'photo' ? 'HARDWARE' : 'CAD VIEW'}`;
    hudTitle.textContent = getDisplayTitle(key, proj);
    hudMeta.textContent = `${activeView.caption} — ${proj.summary?.result || ''}`;
    hudLink.href = `/portfolio/project/?project=${encodeURIComponent(key)}`;

    hudViews.innerHTML = views.map((v, i) =>
      `<button class="exp-view-chip${i === currentViewIndex ? ' is-active' : ''}" type="button" data-view-idx="${i}">${String(i + 1).padStart(2, '0')} ${v.label || '视图'}</button>`
    ).join('');

    if (selectEl) selectEl.value = key;
    renderShelf();

    // Update URL without adding history noise
    const url = new URL(location.href);
    url.searchParams.set('exhibit', key);
    history.replaceState(null, '', url);
  };

  // Event bindings
  hudViews?.addEventListener('click', event => {
    const btn = event.target.closest('[data-view-idx]');
    if (!btn) return;
    renderExhibit(currentKey, Number(btn.dataset.viewIdx));
  });

  selectEl?.addEventListener('change', () => renderExhibit(selectEl.value, 0));

  document.querySelector('#prev-exhibit')?.addEventListener('click', () => {
    const idx = (keys.indexOf(currentKey) - 1 + keys.length) % keys.length;
    renderExhibit(keys[idx], 0);
  });

  document.querySelector('#next-exhibit')?.addEventListener('click', () => {
    const idx = (keys.indexOf(currentKey) + 1) % keys.length;
    renderExhibit(keys[idx], 0);
  });

  document.querySelector('#reset-view')?.addEventListener('click', resetTransform);

  document.querySelector('#zoom-in')?.addEventListener('click', () => {
    scale = clamp(scale * 1.22, 0.5, 4);
    applyTransform();
  });

  document.querySelector('#zoom-out')?.addEventListener('click', () => {
    scale = clamp(scale / 1.22, 0.5, 4);
    applyTransform();
  });

  lightsBtn?.addEventListener('click', () => {
    const lit = document.body.classList.toggle('is-lit');
    lightsBtn.setAttribute('aria-pressed', String(lit));
    lightsBtn.textContent = lit ? '☀ 亮纸模式' : '☾ 暗室蓝图';
  });

  gridBtn?.addEventListener('click', () => {
    const hasGrid = viewport.classList.toggle('has-grid');
    gridBtn.setAttribute('aria-pressed', String(hasGrid));
  });

  shelfBtn?.addEventListener('click', () => {
    const open = shelfEl.hidden;
    shelfEl.hidden = !open;
    shelfBtn.setAttribute('aria-pressed', String(open));
  });

  shelfEl?.addEventListener('click', event => {
    const card = event.target.closest('[data-shelf-key]');
    if (!card) return;
    renderExhibit(card.dataset.shelfKey, 0);
    shelfEl.hidden = true;
    shelfBtn?.setAttribute('aria-pressed', 'false');
  });

  // Pointer pan & wheel zoom on viewport
  viewport?.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    dragging = true;
    startX = event.clientX - tx;
    startY = event.clientY - ty;
    viewport.classList.add('is-dragging');
    viewport.setPointerCapture(event.pointerId);
  });

  viewport?.addEventListener('pointermove', event => {
    if (!dragging) return;
    tx = event.clientX - startX;
    ty = event.clientY - startY;
    applyTransform();
  });

  const endDrag = () => {
    dragging = false;
    viewport?.classList.remove('is-dragging');
  };
  viewport?.addEventListener('pointerup', endDrag);
  viewport?.addEventListener('pointercancel', endDrag);

  viewport?.addEventListener('wheel', event => {
    event.preventDefault();
    const factor = event.deltaY < 0 ? 1.12 : 0.89;
    scale = clamp(scale * factor, 0.5, 4);
    applyTransform();
  }, { passive: false });

  viewport?.addEventListener('dblclick', () => {
    if (scale > 1.1) {
      resetTransform();
    } else {
      scale = 1.85;
      applyTransform();
    }
  });

  // Keyboard shortcuts (ArrowLeft / ArrowRight to step exhibits, 0 to reset, L to toggle lights)
  document.addEventListener('keydown', event => {
    if (event.target.matches('select, input, textarea')) return;
    if (event.key === 'ArrowLeft') {
      const idx = (keys.indexOf(currentKey) - 1 + keys.length) % keys.length;
      renderExhibit(keys[idx], 0);
    } else if (event.key === 'ArrowRight') {
      const idx = (keys.indexOf(currentKey) + 1) % keys.length;
      renderExhibit(keys[idx], 0);
    } else if (event.key === '0' || event.key === 'r' || event.key === 'R') {
      resetTransform();
    } else if (event.key === 'Escape' && shelfEl && !shelfEl.hidden) {
      shelfEl.hidden = true;
      shelfBtn?.setAttribute('aria-pressed', 'false');
    }
  });

  renderExhibit(currentKey, 0);
})();
