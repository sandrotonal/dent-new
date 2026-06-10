/* Dentavia — services page (services.html)
   - tab interface
   - fan stack (CardStack adaptation)
*/
(() => {
  'use strict';

  // ---- TABS ----
  const tabsRoot = document.getElementById('tabs');
  if (tabsRoot) {
    const tabBtns = Array.from(tabsRoot.querySelectorAll('.tabs-nav-item'));
    const tabPanes = Array.from(tabsRoot.querySelectorAll('.tabs-pane'));

    function activateTab(i) {
      tabBtns.forEach((b, j) => {
        b.classList.toggle('active', j === i);
        b.setAttribute('aria-selected', j === i ? 'true' : 'false');
      });
      tabPanes.forEach((p, j) => p.classList.toggle('active', j === i));
    }

    tabBtns.forEach((btn, i) => {
      btn.addEventListener('click', (e) => { e.preventDefault(); activateTab(i); });
      btn.addEventListener('mouseenter', () => {
        if (window.matchMedia('(min-width: 901px)').matches) activateTab(i);
      });
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    });
  }

  // ---- FAN STACK ----
  const stage = document.getElementById('fanStage');
  const dotsEl = document.getElementById('fanDots');
  if (!stage || !dotsEl) return;

  function t(key) {
    const lang = localStorage.getItem('dentavia-lang') || 'en';
    const I = window.DENTAVIA_I18N;
    if (!I) return '';
    for (const l of [lang, 'en']) {
      const d = I[l];
      if (d && d[key] !== undefined) return d[key];
    }
    return '';
  }

  const data = [
    { n: 'I', k: 'services.visual.0.title', d: 'services.visual.0.desc' },
    { n: 'II', k: 'services.visual.1.title', d: 'services.visual.1.desc' },
    { n: 'III', k: 'services.visual.2.title', d: 'services.visual.2.desc' },
    { n: 'IV', k: 'services.visual.3.title', d: 'services.visual.3.desc' },
    { n: 'V', k: 'services.visual.4.title', d: 'services.visual.4.desc' },
    { n: 'VI', k: 'services.visual.5.title', d: 'services.visual.5.desc' },
    { n: 'VII', k: 'services.visual.6.title', d: 'services.visual.6.desc' },
    { n: 'VIII', k: 'services.visual.7.title', d: 'services.visual.7.desc' },
  ];

  let active = 0;
  let timer = null;

  function buildCards() {
    stage.innerHTML = '';
    dotsEl.innerHTML = '';
    data.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'fan-card' + (i === 0 ? ' active' : '') + (i !== 0 ? ' inactive' : '');
      card.dataset.i = i;
      card.innerHTML = `<div class="fan-card-body">
        <div class="fan-card-num">${item.n}</div>
        <div class="fan-card-title">${t(item.k)}</div>
        <div class="fan-card-desc">${t(item.d)}</div>
      </div>`;
      card.addEventListener('click', () => goTo(i));
      stage.appendChild(card);

      const dot = document.createElement('button');
      dot.className = 'fan-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Card ' + (i + 1));
      dot.addEventListener('click', (e) => { e.stopPropagation(); goTo(i); });
      dotsEl.appendChild(dot);
    });
  }

  function layout() {
    const cards = stage.querySelectorAll('.fan-card');
    const len = cards.length;
    if (len === 0) return;

    const isMobile = window.innerWidth <= 600;
    const totalSpread = Math.min(len - 1, isMobile ? 3 : 4);
    const overlapFactor = isMobile ? 0.55 : 0.42;
    const cardWidth = cards[0].offsetWidth || 300;
    const step = cardWidth * overlapFactor;

    cards.forEach((card, i) => {
      const off = i - active;
      const abs = Math.abs(off);
      const vis = abs <= totalSpread + 1;
      card.style.display = vis ? '' : 'none';
      card.classList.toggle('active', off === 0);
      if (!vis) return;
      const dir = off > 0 ? 1 : -1;
      const x = off * step * (1 - abs * 0.06);
      const scale = 1 - abs * 0.07;
      card.style.transform = off === 0
        ? 'translateX(0) scale(1)'
        : `translateX(${x}px) scale(${Math.max(0.75, scale)})`;
      card.style.zIndex = 10 - abs;
      card.style.opacity = abs > totalSpread ? 0 : Math.max(0.35, 1 - abs * 0.18);
      card.classList.toggle('inactive', off !== 0);
    });

    const dots = dotsEl.querySelectorAll('.fan-dot');
    dots.forEach((d, j) => d.classList.toggle('active', j === active));
  }

  function goTo(i) {
    if (i < 0 || i >= data.length || i === active) return;
    active = i;
    layout();
    restartAuto();
  }

  function next() { goTo((active + 1) % data.length); }
  function prev() { goTo((active - 1 + data.length) % data.length); }

  function startAuto() { stopAuto(); timer = setInterval(next, 4500); }
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }
  function restartAuto() { startAuto(); }

  stage.addEventListener('mouseenter', stopAuto);
  stage.addEventListener('mouseleave', startAuto);
  dotsEl.addEventListener('mouseenter', stopAuto);
  dotsEl.addEventListener('mouseleave', startAuto);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });

  let resizeRAF = null;
  window.addEventListener('resize', () => {
    if (resizeRAF) return;
    resizeRAF = requestAnimationFrame(() => { layout(); resizeRAF = null; });
  });

  // Rebuild on language switch
  const langObs = new MutationObserver(() => { buildCards(); layout(); if (timer) restartAuto(); });
  const html = document.documentElement;
  langObs.observe(html, { attributes: true, attributeFilter: ['lang'] });

  buildCards();
  layout();
  startAuto();
})();
