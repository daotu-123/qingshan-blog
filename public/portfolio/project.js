(() => {
  const root = document.querySelector('#project-root');
  const chapterNav = document.querySelector('#chapter-nav');
  const data = window.portfolioProjects || {};
  const key = new URLSearchParams(location.search).get('project');
  const project = data[key];

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
  const baseName = src => String(src || '').split('/').pop().replace(/\.[a-z0-9]+$/i, '');

  if (!root) return;

  if (!project) {
    if (chapterNav) chapterNav.hidden = true;
    root.innerHTML = `<div class="wrap"><section class="case-empty"><h1>没有找到这个项目</h1><p>请从作品目录中选择一件作品查看完整工程记录。</p><a class="btn btn-primary" href="/portfolio/#projects">返回作品目录 →</a></section></div>`;
    document.title = `项目未找到 · 机械工程作品集`;
    return;
  }

  const displayTitle = project.title;

  document.title = `${displayTitle} · 机械工程作品集`;

  // Build chapter navigation items
  const chapters = [{ id: 'overview', num: '00', label: '概览' }];
  (project.sections || []).forEach((sec, idx) => {
    const id = `sec-${sec.id || idx + 1}`;
    chapters.push({ id, num: String(idx + 1).padStart(2, '0'), label: sec.label || '项目说明' });
  });
  if (project.evidence?.length) chapters.push({ id: 'evidence', num: 'EV', label: '工程核查' });
  if (project.gallery?.length) chapters.push({ id: 'archive', num: 'IMG', label: '作品视图' });
  if (project.drawings?.length) chapters.push({ id: 'drawings', num: 'DWG', label: '工程图' });
  chapters.push({ id: 'downloads', num: 'DL', label: '文件下载' });
  chapters.push({ id: 'record', num: 'REC', label: '技术记录' });

  if (chapterNav) {
    chapterNav.innerHTML = `<div class="chapter-nav-inner">${chapters.map((ch, idx) =>
      `<a class="chapter-link${idx === 0 ? ' is-active' : ''}" href="#${escapeHtml(ch.id)}" data-chapter-link="${escapeHtml(ch.id)}"><b>${escapeHtml(ch.num)}</b><span>${escapeHtml(ch.label)}</span></a>`
    ).join('')}</div>`;
  }

  // Build interactive multi-view tour stage
  const views = project.tourViews?.length ? project.tourViews : [project.cover];
  const initialView = views[0];
  const tourControlsHtml = views.length > 1
    ? `<div class="tour-steps" role="group" aria-label="切换项目视图">${views.map((v, i) =>
        `<button class="tour-btn${i === 0 ? ' is-active' : ''}" type="button" data-tour-index="${i}" aria-pressed="${i === 0}">${String(i + 1).padStart(2, '0')} · ${escapeHtml(v.label || '视图')}</button>`
      ).join('')}</div>`
    : `<span class="kw-index">VIEW 01 / 01</span>`;

  // Render engineering chapters
  const chaptersHtml = (project.sections || []).map((sec, idx) => {
    const secId = `sec-${sec.id || idx + 1}`;
    const num = String(idx + 1).padStart(2, '0');
    const paragraphs = (sec.paragraphs || []).map(p => `<p>${escapeHtml(p)}</p>`).join('');
    const items = sec.items?.length ? `<ul>${sec.items.map(it => `<li>${escapeHtml(it)}</li>`).join('')}</ul>` : '';
    const hasFigure = Boolean(sec.figure);
    const figureHtml = hasFigure
      ? `<figure class="chapter-figure">
          <div class="figure-mat${sec.figure.type === 'photo' ? ' is-photo' : ''}">
            <button type="button" data-image-src="${escapeHtml(sec.figure.src)}" data-image-alt="${escapeHtml(sec.figure.alt)}" data-image-caption="${escapeHtml(sec.figure.caption)}">
              <img src="${escapeHtml(sec.figure.src)}" alt="${escapeHtml(sec.figure.alt)}" loading="lazy">
            </button>
            <button class="image-affordance" type="button" aria-label="放大查看图片" data-image-src="${escapeHtml(sec.figure.src)}" data-image-alt="${escapeHtml(sec.figure.alt)}" data-image-caption="${escapeHtml(sec.figure.caption)}">+</button>
          </div>
          <figcaption>${escapeHtml(sec.figure.caption)}</figcaption>
        </figure>`
      : '';

    return `<section class="case-chapter" id="${escapeHtml(secId)}">
      <div class="wrap">
        <div class="chapter-grid${hasFigure ? '' : ' is-single'}">
          ${hasFigure
            ? `<div class="chapter-copy"><p class="chapter-index">${num} / ${escapeHtml(sec.label || '工程内容')}</p><h2>${escapeHtml(sec.title)}</h2>${paragraphs}${items}</div>${figureHtml}`
            : `<div><p class="chapter-index">${num} / ${escapeHtml(sec.label || '工程内容')}</p></div><div class="chapter-copy"><h2>${escapeHtml(sec.title)}</h2>${paragraphs}${items}</div>`
          }
        </div>
      </div>
    </section>`;
  }).join('');

  // Render engineering evidence review table
  const evidenceHtml = project.evidence?.length
    ? `<section class="case-chapter" id="evidence">
        <div class="wrap">
          <div class="kw-opener">
            <div class="kw-opener-left"><span class="kw-index">EV</span><span class="kw-label">工程核查与产出清单</span></div>
            <span class="kw-aside">${project.evidence.length} 项记录</span>
          </div>
          <table class="evidence-table">
            <thead>
              <tr><th>项目 / 模块</th><th>事实说明</th><th>依据标记</th></tr>
            </thead>
            <tbody>
              ${project.evidence.map(row => `<tr>
                <td>${escapeHtml(row.item)}</td>
                <td>${escapeHtml(row.detail)}</td>
                <td><span class="evidence-basis">${escapeHtml(row.basis)}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>`
    : '';

  // Render image archive
  const galleryHtml = project.gallery?.length
    ? `<section class="case-chapter" id="archive">
        <div class="wrap">
          <div class="kw-opener">
            <div class="kw-opener-left"><span class="kw-index">IMG</span><span class="kw-label">作品视图档案</span></div>
            <span class="kw-aside">点击图片或 + 放大</span>
          </div>
          <div class="case-archive-grid">
            ${project.gallery.map((img, i) => `<figure class="archive-card${img.wide ? ' archive-card-wide' : ''}" id="img-${escapeHtml(key)}-${escapeHtml(baseName(img.src))}">
              <div class="figure-mat${project.photoGallery ? ' is-photo' : ''}">
                <button type="button" data-image-src="${escapeHtml(img.src)}" data-image-alt="${escapeHtml(img.alt)}" data-image-caption="${escapeHtml(img.caption)}">
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy">
                </button>
                <button class="image-affordance" type="button" aria-label="放大查看图片" data-image-src="${escapeHtml(img.src)}" data-image-alt="${escapeHtml(img.alt)}" data-image-caption="${escapeHtml(img.caption)}">+</button>
              </div>
              <figcaption><b>${String(i + 1).padStart(2, '0')}</b><span>${escapeHtml(img.caption)}</span></figcaption>
            </figure>`).join('')}
          </div>
        </div>
      </section>`
    : '';

  // Render engineering drawings
  const drawingsHtml = project.drawings?.length
    ? `<section class="case-chapter" id="drawings">
        <div class="wrap">
          <div class="kw-opener">
            <div class="kw-opener-left"><span class="kw-index">DWG</span><span class="kw-label">工程图输出</span></div>
            <span class="kw-aside">${project.drawings.length} 张局部工程图 · 点击看细节</span>
          </div>
          <div class="case-archive-grid">
            ${project.drawings.map((d, i) => `<figure class="archive-card${d.wide ? ' archive-card-wide' : ''}">
              <div class="figure-mat">
                <button type="button" data-image-src="${escapeHtml(d.src)}" data-image-alt="${escapeHtml(d.alt)}" data-image-caption="${escapeHtml(d.caption)}">
                  <img src="${escapeHtml(d.src)}" alt="${escapeHtml(d.alt)}" loading="lazy">
                </button>
                <button class="image-affordance" type="button" aria-label="放大查看工程图" data-image-src="${escapeHtml(d.src)}" data-image-alt="${escapeHtml(d.alt)}" data-image-caption="${escapeHtml(d.caption)}">+</button>
              </div>
              <figcaption><b>DWG ${String(i + 1).padStart(2, '0')}</b><span>${escapeHtml(d.caption)}</span></figcaption>
            </figure>`).join('')}
          </div>
        </div>
      </section>`
    : '';

  // Render a reusable download area. Add project-specific files to project.downloads later.
  const downloads = project.downloads?.length
    ? project.downloads
    : [{
        title: '公开作品集样板包',
        description: '包含代表模型预览图和项目说明，适合了解作品集的展示结构。当前不含原始 CAD 源文件。',
        meta: 'ZIP · 970 KB · 图片 + 说明',
        href: '/portfolio/downloads/qingshan-mechanical-sample-pack.zip',
        status: '公开样板'
      }];
  const downloadsHtml = `<section class="case-chapter downloads-chapter" id="downloads">
    <div class="wrap">
      <div class="kw-opener">
        <div class="kw-opener-left"><span class="kw-index">DL</span><span class="kw-label">文件下载</span></div>
        <span class="kw-aside">公开资料与样板</span>
      </div>
      <div class="download-grid">
        ${downloads.map(file => `<article class="download-card">
          <div class="download-card-icon" aria-hidden="true">↓</div>
          <div class="download-card-copy">
            <p class="download-card-status">${escapeHtml(file.status || '公开文件')}</p>
            <h2>${escapeHtml(file.title || '文件下载')}</h2>
            <p>${escapeHtml(file.description || '')}</p>
            <small>${escapeHtml(file.meta || '')}</small>
          </div>
          <a class="btn btn-outline download-card-action" href="${escapeHtml(file.href || '#')}" download>下载文件 <span aria-hidden="true">↓</span></a>
        </article>`).join('')}
      </div>
    </div>
  </section>`;

  // Render technical record accordions + sidebar
  const toolsHtml = (project.tools || []).map(t => `<span>${escapeHtml(t)}</span>`).join('');
  const accordionsHtml = (project.records || []).map((rec, i) => `<details${i === 0 ? ' open' : ''}>
    <summary>${escapeHtml(rec.title)}</summary>
    <div class="accordion-body"><p>${escapeHtml(rec.body)}</p></div>
  </details>`).join('');

  const recordHtml = `<section class="case-chapter" id="record">
    <div class="wrap">
      <div class="kw-opener">
        <div class="kw-opener-left"><span class="kw-index">REC</span><span class="kw-label">技术记录与角色边界</span></div>
        <span class="kw-aside">${escapeHtml(project.caseNumber || '')}</span>
      </div>
      <div class="record-layout">
        <aside class="record-sidebar">
          <h3>${escapeHtml(project.role?.title || '角色说明')}</h3>
          <p>${escapeHtml(project.role?.text || '')}</p>
          <h3>工具与方法</h3>
          <div class="record-tools">${toolsHtml}</div>
        </aside>
        <div class="tech-accordion" aria-label="技术细节折叠说明">
          ${accordionsHtml}
          <details>
            <summary>项目基础元数据</summary>
            <div class="accordion-body">
              <ul>${(project.meta || []).map(m => `<li><strong>${escapeHtml(m.label)}：</strong>${escapeHtml(m.value)}</li>`).join('')}</ul>
            </div>
          </details>
        </div>
      </div>
    </div>
  </section>`;

  // Next Case & Studio closing band
  const nextProj = project.next && data[project.next] ? data[project.next] : null;
  const nextBandHtml = `<section class="case-next-band">
    <div class="wrap">
      <div class="case-next-grid">
        <div>
          <p class="case-next-kicker">NEXT CASE / 下一个项目</p>
          ${nextProj
            ? `<h2 class="case-next-title"><a href="/portfolio/project/?project=${encodeURIComponent(project.next)}">${escapeHtml(nextProj.shortTitle)} →</a></h2>`
            : `<h2 class="case-next-title"><a href="/portfolio/#projects">返回全部作品 →</a></h2>`
          }
        </div>
        <div class="case-next-studio">
          <p class="case-next-kicker">CAD STUDIO / 暗色工程台</p>
          <p>在交互式暗色 CAD 工作室中自由缩放、拖拽与切换该展品的全部视图。</p>
          <a class="btn btn-outline" href="/portfolio/studio/?exhibit=${encodeURIComponent(key)}">在模型工作室中打开 →</a>
        </div>
      </div>
    </div>
  </section>`;

  // Render full page
  root.innerHTML = `
    <section class="case-hero" id="overview">
      <div class="wrap">
        <div class="case-kicker-row">
          <span class="case-num-badge">${escapeHtml(project.caseNumber || 'CASE')}</span>
          <span class="case-cat-badge">${escapeHtml(project.kicker)}</span>
        </div>
        <div class="case-title-row">
          <h1>${escapeHtml(displayTitle)}</h1>
          <p class="case-deck">${escapeHtml(project.subtitle)}</p>
        </div>
        <div class="case-tour-stage" id="img-${escapeHtml(key)}-cover">
          <div class="case-stage-viewport${initialView.type === 'photo' ? ' is-photo' : ''}" id="tour-viewport">
            <img id="tour-image" src="${escapeHtml(initialView.src)}" alt="${escapeHtml(initialView.caption)}">
            <button id="tour-zoom" class="image-affordance" type="button" aria-label="放大查看当前视图" data-image-src="${escapeHtml(initialView.src)}" data-image-alt="${escapeHtml(initialView.caption)}" data-image-caption="${escapeHtml(initialView.caption)}">+</button>
          </div>
          <div class="case-tour-bar">
            ${tourControlsHtml}
            <span id="tour-caption" class="tour-caption">${escapeHtml(initialView.caption)}</span>
          </div>
        </div>
        <div class="case-summary-bar">
          <div class="summary-cell"><span>承担角色 / ROLE</span><strong>${escapeHtml(project.summary?.role || '')}</strong></div>
          <div class="summary-cell"><span>核心产出 / RESULT</span><strong>${escapeHtml(project.summary?.result || '')}</strong></div>
          <div class="summary-cell"><span>当前状态 / STATUS</span><strong>${escapeHtml(project.summary?.status || '')}</strong></div>
          <div class="summary-actions">
            <a class="text-underline" href="#${escapeHtml(chapters[1]?.id || 'record')}">阅读工程说明 ↓</a>
            <a class="text-underline" href="/portfolio/studio/?exhibit=${encodeURIComponent(key)}">模型工作室 →</a>
          </div>
        </div>
      </div>
    </section>
    ${chaptersHtml}
    ${evidenceHtml}
    ${galleryHtml}
    ${drawingsHtml}
    ${downloadsHtml}
    ${recordHtml}
    ${nextBandHtml}
  `;

  // Wire up interactive multi-view tour stage buttons
  const tourViewport = document.querySelector('#tour-viewport');
  const tourImage = document.querySelector('#tour-image');
  const tourZoom = document.querySelector('#tour-zoom');
  const tourCaption = document.querySelector('#tour-caption');
  const tourButtons = [...document.querySelectorAll('[data-tour-index]')];

  tourButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.tourIndex);
      const view = views[idx];
      if (!view || !tourImage) return;
      tourImage.src = view.src;
      tourImage.alt = view.caption;
      tourViewport.classList.toggle('is-photo', view.type === 'photo');
      tourCaption.textContent = view.caption;
      if (tourZoom) {
        tourZoom.dataset.imageSrc = view.src;
        tourZoom.dataset.imageAlt = view.caption;
        tourZoom.dataset.imageCaption = view.caption;
      }
      tourButtons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  // Scrollspy for sticky chapter navigation
  const chapterLinks = [...document.querySelectorAll('[data-chapter-link]')];
  const observedSections = chapters.map(c => document.getElementById(c.id)).filter(Boolean);
  if ('IntersectionObserver' in window && observedSections.length) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const activeId = visible[0].target.id;
      chapterLinks.forEach(link => {
        link.classList.toggle('is-active', link.dataset.chapterLink === activeId);
      });
    }, { rootMargin: '-140px 0px -65% 0px', threshold: 0 });
    observedSections.forEach(sec => observer.observe(sec));
  }

  // Native <dialog closedby="any"> lightbox with Safari fallback
  const dialog = document.querySelector('.image-dialog');
  const dialogImage = dialog?.querySelector('img');
  const dialogCaption = dialog?.querySelector('.dialog-caption');

  const openLightbox = trigger => {
    if (!dialog || !dialogImage) return;
    dialogImage.src = trigger.dataset.imageSrc || '';
    dialogImage.alt = trigger.dataset.imageAlt || '';
    if (dialogCaption) dialogCaption.textContent = trigger.dataset.imageCaption || '';
    if (!dialog.open) dialog.showModal();
  };

  root.addEventListener('click', event => {
    const trigger = event.target.closest('[data-image-src]');
    if (trigger) openLightbox(trigger);
  });

  dialog?.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());

  // Feature-detected fallback for browsers without <dialog closedby="any">
  if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  }

  // Honor deep-link hash scroll (e.g. from studio)
  const hashTarget = decodeURIComponent(location.hash.slice(1));
  if (hashTarget) {
    const target = document.getElementById(hashTarget);
    if (target) target.scrollIntoView({ block: 'center' });
  }
})();
