/* Dentavia — about page (about.html)
   - breakable cards (BreakableCard adaptation)
*/
(() => {
  'use strict';

  const grid = document.getElementById('approachGrid');
  if (!grid) return;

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
    {
      letter: 'A', title: 'about.approach.0.title', snippet: 'about.approach.0.snippet',
      backTitle: 'about.approach.0.backTitle', backText: 'about.approach.0.backText',
    },
    {
      letter: 'B', title: 'about.approach.1.title', snippet: 'about.approach.1.snippet',
      backTitle: 'about.approach.1.backTitle', backText: 'about.approach.1.backText',
    },
    {
      letter: 'C', title: 'about.approach.2.title', snippet: 'about.approach.2.snippet',
      backTitle: 'about.approach.2.backTitle', backText: 'about.approach.2.backText',
    },
    {
      letter: 'D', title: 'about.approach.3.title', snippet: 'about.approach.3.snippet',
      backTitle: 'about.approach.3.backTitle', backText: 'about.approach.3.backText',
    },
  ];

  let cardStates = [];

  function buildCards() {
    grid.innerHTML = '';
    cardStates = data.map(() => ({ state: 'idle', crackProgress: 0, crackTimer: null, fallTimer: null, closeTimer: null }));

    data.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'break-card';
      card.dataset.i = i;

      card.innerHTML = `
        <div class="break-card-inner">
          <div class="break-card-front">
            <div class="break-letter">${item.letter}</div>
            <div class="break-title">${t(item.title)}</div>
            <div class="break-snippet">${t(item.snippet)}</div>
            <span class="break-hint">${t('about.approach.hint')}</span>
          </div>
          <div class="break-card-back">
            <div class="break-back-title">${t(item.backTitle)}</div>
            <div class="break-back-text">${t(item.backText)}</div>
            <button class="break-close">${t('about.approach.close')}</button>
          </div>
        </div>
        <svg class="break-crack" viewBox="0 0 200 200" preserveAspectRatio="none">
          <path d="M0 0 L40 20 L30 60 L70 80 L50 120 L90 150 L80 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <path d="M200 0 L170 30 L180 70 L140 90 L160 140 L120 180 L130 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <path d="M10 120 L50 110 L40 80 L80 60 L60 30" fill="none" stroke="currentColor" stroke-width="1.5"/>
        </svg>
        <div class="break-bar" style="width:0%"></div>
      `;

      const st = cardStates[i];
      const cracks = card.querySelectorAll('.break-crack path');
      const bar = card.querySelector('.break-bar');

      function clearCracks() {
        cracks.forEach(p => { p.style.opacity = '0'; });
      }

      function resetCard() {
        if (st.crackTimer) clearInterval(st.crackTimer);
        if (st.fallTimer) clearTimeout(st.fallTimer);
        if (st.closeTimer) clearTimeout(st.closeTimer);
        st.state = 'idle';
        st.crackProgress = 0;
        card.classList.remove('cracking', 'open', 'fallen');
        clearCracks();
        bar.style.width = '0%';
        bar.classList.remove('damaged');
      }

      function doCrack() {
        if (st.state !== 'idle') return;
        st.state = 'cracking';
        card.classList.add('cracking');
        clearCracks();
        st.crackProgress = 0;

        st.crackTimer = setInterval(() => {
          st.crackProgress += 8;
          bar.style.width = Math.min(st.crackProgress, 100) + '%';
          if (st.crackProgress > 30) cracks[0].style.opacity = '0.4';
          if (st.crackProgress > 55) cracks[1].style.opacity = '0.35';
          if (st.crackProgress > 75) cracks[2].style.opacity = '0.3';
          if (st.crackProgress >= 100) {
            clearInterval(st.crackTimer);
            bar.style.width = '100%';
            bar.classList.add('damaged');
            st.fallTimer = setTimeout(() => {
              st.state = 'fallen';
              card.classList.add('fallen');
              st.closeTimer = setTimeout(() => resetCard(), 2000);
            }, 500);
          }
        }, 80);
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('.break-close')) { e.stopPropagation(); resetCard(); return; }
        if (st.state === 'idle') doCrack();
      });

      const closeBtn = card.querySelector('.break-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => { e.stopPropagation(); resetCard(); });
      }

      // Drag to crack (desktop)
      let dragStartX = 0, dragging = false;
      card.addEventListener('mousedown', (e) => {
        if (st.state !== 'idle' || e.target.closest('.break-close')) return;
        dragStartX = e.clientX;
        dragging = true;
      });
      window.addEventListener('mousemove', (e) => {
        if (!dragging || st.state !== 'idle') return;
        if (Math.abs(e.clientX - dragStartX) > 30) { dragging = false; doCrack(); }
      });
      window.addEventListener('mouseup', () => { dragging = false; });

      grid.appendChild(card);
    });
  }

  function reapplyText() {
    const cards = grid.querySelectorAll('.break-card');
    cards.forEach((card, i) => {
      if (i >= data.length) return;
      const item = data[i];
      const els = card.querySelectorAll('.break-title, .break-snippet, .break-hint, .break-back-title, .break-back-text, .break-close');
      if (els[0]) els[0].textContent = t(item.title);
      if (els[1]) els[1].textContent = t(item.snippet);
      if (els[2]) els[2].textContent = t('about.approach.hint');
      if (els[3]) els[3].textContent = t(item.backTitle);
      if (els[4]) els[4].textContent = t(item.backText);
      if (els[5]) els[5].textContent = t('about.approach.close');
    });
  }

  const langObs = new MutationObserver(() => { reapplyText(); });
  const html = document.documentElement;
  langObs.observe(html, { attributes: true, attributeFilter: ['lang'] });

  buildCards();
})();
