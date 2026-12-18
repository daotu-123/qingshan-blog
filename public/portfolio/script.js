(() => {
  // Mobile navigation toggle
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const closeMenu = () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', '打开导航');
    nav?.classList.remove('is-open');
  };
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    nav?.classList.toggle('is-open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  // Interactive Skill Marquee Detail Card
  const skillStrip = document.querySelector('.hero-skill-strip');
  const skillCard = document.querySelector('#skill-detail-card');
  if (skillStrip && skillCard) {
    const kickerEl = skillCard.querySelector('.skill-detail-kicker');
    const titleEl = skillCard.querySelector('.skill-detail-title');
    const descEl = skillCard.querySelector('.skill-detail-desc');
    let activeSkillBtn = null;

    const showSkill = btn => {
      if (activeSkillBtn && activeSkillBtn !== btn) activeSkillBtn.classList.remove('is-active');
      activeSkillBtn = btn;
      btn.classList.add('is-active');
      kickerEl.textContent = btn.dataset.skillCategory || 'ENGINEERING TOOL';
      titleEl.textContent = btn.textContent.trim();
      descEl.textContent = btn.dataset.skillDetail || '';

      const rect = btn.getBoundingClientRect();
      const cardWidth = Math.min(300, window.innerWidth - 32);
      const left = Math.max(16, Math.min(rect.left + rect.width / 2 - cardWidth / 2, window.innerWidth - cardWidth - 16));
      const top = Math.max(16, rect.top - 122);
      skillCard.style.left = `${left}px`;
      skillCard.style.top = `${top}px`;
      skillCard.classList.add('is-visible');
      skillCard.setAttribute('aria-hidden', 'false');
    };

    const hideSkill = () => {
      if (activeSkillBtn) activeSkillBtn.classList.remove('is-active');
      activeSkillBtn = null;
      skillCard.classList.remove('is-visible');
      skillCard.setAttribute('aria-hidden', 'true');
    };

    skillStrip.querySelectorAll('.skill-item').forEach(btn => {
      btn.addEventListener('mouseenter', () => showSkill(btn));
      btn.addEventListener('focus', () => showSkill(btn));
      btn.addEventListener('mouseleave', hideSkill);
      btn.addEventListener('blur', hideSkill);
    });
    window.addEventListener('scroll', hideSkill, { passive: true });
  }

  // Homepage Project Category Filtering + Search + Live Counts
  const cards = [...document.querySelectorAll('[data-work-card]')];
  if (!cards.length) return;
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const searchInput = document.querySelector('#work-search');
  const countAside = document.querySelector('#work-count');
  const empty = document.querySelector('#work-empty');
  let activeFilter = 'all';

  // Compute accurate per-tab badge counts from cards
  filterButtons.forEach(button => {
    const tag = button.dataset.filter || 'all';
    const countSpan = button.querySelector('.filter-count');
    if (!countSpan) return;
    const matched = tag === 'all'
      ? cards.length
      : cards.filter(card => (card.dataset.tags || '').split(/\s+/).includes(tag)).length;
    countSpan.textContent = String(matched);
  });

  const updateWorks = () => {
    const query = (searchInput?.value || '').trim().toLocaleLowerCase('zh-CN');
    let visible = 0;
    cards.forEach(card => {
      const tags = (card.dataset.tags || '').split(/\s+/).filter(Boolean);
      const matchesCategory = activeFilter === 'all' || tags.includes(activeFilter);
      const searchText = `${card.dataset.search || ''} ${card.textContent || ''}`.toLocaleLowerCase('zh-CN');
      const matchesSearch = !query || searchText.includes(query);
      const show = matchesCategory && matchesSearch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (countAside) countAside.textContent = `显示 ${visible} / ${cards.length} 件作品`;
    if (empty) empty.hidden = visible !== 0;
  };

  filterButtons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    updateWorks();
  }));

  searchInput?.addEventListener('input', updateWorks);
  updateWorks();
})();
