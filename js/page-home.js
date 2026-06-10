/* Dentavia — home page only (index.html)
   - hero slider (auto, parallax, dots)
   - before/after slider (drag, dots)
   - 3D tilt on tilt-img elements
   - form submit -> thanks overlay
   - loader
*/
(() => {
  'use strict';

  // HERO SLIDER
  const heroSlider = document.getElementById('heroSlider');
  const heroBg = document.getElementById('heroBg');
  const heroDotsEl = document.getElementById('heroDots');

  if (heroSlider && heroBg && heroDotsEl) {
    const frames = Array.from(heroSlider.querySelectorAll('.hero-frame'));
    let heroIndex = 0;
    let heroTimer;

    frames.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'hero-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Slide ' + (i + 1));
      d.addEventListener('click', (e) => { e.stopPropagation(); goHero(i, true); });
      heroDotsEl.appendChild(d);
    });
    const dots = Array.from(heroDotsEl.querySelectorAll('.hero-dot'));

    function setHeroBg() {
      const url = frames[heroIndex].dataset.img;
      heroBg.style.backgroundImage = `url(${url})`;
    }
    function goHero(i, restart) {
      heroIndex = (i + frames.length) % frames.length;
      frames.forEach((f, j) => f.classList.toggle('active', j === heroIndex));
      dots.forEach((d, j) => d.classList.toggle('active', j === heroIndex));
      heroBg.style.opacity = '0';
      setTimeout(() => {
        setHeroBg();
        setTimeout(() => { heroBg.style.opacity = '0.5'; }, 80);
      }, 500);
      if (restart) restartAuto();
    }
    function next() { goHero(heroIndex + 1, false); }
    function startAuto() { stopAuto(); heroTimer = setInterval(next, 5500); }
    function stopAuto() { if (heroTimer) clearInterval(heroTimer); }
    function restartAuto() { stopAuto(); startAuto(); }

    setHeroBg();
    startAuto();
    heroSlider.addEventListener('mouseenter', stopAuto);
    heroSlider.addEventListener('mouseleave', startAuto);

    if (window.matchMedia('(min-width: 901px)').matches) {
      const hero = document.getElementById('hero');
      if (hero) {
        hero.addEventListener('mousemove', (e) => {
          const x = (e.clientX / window.innerWidth - 0.5) * 2;
          const y = (e.clientY / window.innerHeight - 0.5) * 2;
          heroBg.style.transform = `translate3d(${x * -12}px, ${y * -8}px, 0) scale(1.05)`;
        });
        hero.addEventListener('mouseleave', () => { heroBg.style.transform = ''; });
      }
    }
  }

  // BA SLIDER
  const ba = document.getElementById('ba');
  if (ba) {
    const clip = document.getElementById('baClip');
    const bar = document.getElementById('baBar');
    const baseImg = ba.querySelector('.ba-base');
    const afterImg = clip.querySelector('img');
    let dragging = false;

    const pairs = [
      { b: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1400&q=85', a: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1400&q=85' },
      { b: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1400&q=85', a: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1400&q=85' },
      { b: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1400&q=85', a: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1400&q=85' },
      { b: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1400&q=85', a: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1400&q=85' },
    ];

    function setPos(p) {
      p = Math.max(0, Math.min(100, p));
      clip.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
      bar.style.left = p + '%';
    }
    function update(x) {
      const r = ba.getBoundingClientRect();
      setPos(((x - r.left) / r.width) * 100);
    }

    ba.addEventListener('mousedown', (e) => { dragging = true; update(e.clientX); e.preventDefault(); });
    window.addEventListener('mousemove', (e) => { if (dragging) update(e.clientX); });
    window.addEventListener('mouseup', () => { dragging = false; });
    ba.addEventListener('touchstart', (e) => { dragging = true; update(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchmove', (e) => { if (dragging) update(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchend', () => { dragging = false; });

    const baDots = Array.from(document.querySelectorAll('.ba-dot'));
    baDots.forEach((d) => {
      d.addEventListener('click', () => {
        const i = parseInt(d.dataset.pair);
        baDots.forEach((x) => x.classList.remove('active'));
        d.classList.add('active');
        baseImg.src = pairs[i].b;
        afterImg.src = pairs[i].a;
        setPos(50);
      });
    });
  }

  // 3D TILT
  if (window.matchMedia('(min-width: 901px)').matches) {
    document.querySelectorAll('.tilt-img').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        const img = el.querySelector('img');
        if (img) img.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${y * -6}deg)`;
      });
      el.addEventListener('mouseleave', () => {
        const img = el.querySelector('img');
        if (img) img.style.transform = '';
      });
    });
  }

  // FORM
  const form = document.getElementById('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const thanks = document.getElementById('formThanks');
      if (thanks) {
        thanks.classList.add('show');
        setTimeout(() => { thanks.classList.remove('show'); form.reset(); }, 4500);
      }
    });
  }

  // FAN STACK (home page)
  const fanStage = document.getElementById('fanStageHome');
  const fanDots = document.getElementById('fanDotsHome');
  if (fanStage && fanDots) {
    const fdata = [
      { n: 'I', k: 'services.visual.0.title', d: 'services.visual.0.desc' },
      { n: 'II', k: 'services.visual.1.title', d: 'services.visual.1.desc' },
      { n: 'III', k: 'services.visual.2.title', d: 'services.visual.2.desc' },
      { n: 'IV', k: 'services.visual.3.title', d: 'services.visual.3.desc' },
      { n: 'V', k: 'services.visual.4.title', d: 'services.visual.4.desc' },
      { n: 'VI', k: 'services.visual.5.title', d: 'services.visual.5.desc' },
      { n: 'VII', k: 'services.visual.6.title', d: 'services.visual.6.desc' },
      { n: 'VIII', k: 'services.visual.7.title', d: 'services.visual.7.desc' },
    ];
    function ft(key) {
      const lang = localStorage.getItem('dentavia-lang') || 'en';
      const I = window.DENTAVIA_I18N;
      if (!I) return '';
      for (const l of [lang, 'en']) { const d = I[l]; if (d && d[key] !== undefined) return d[key]; }
      return '';
    }
    function fLayout() {
      const cards = fanStage.querySelectorAll('.fan-card');
      const len = cards.length;
      if (!len) return;
      const isMob = window.innerWidth <= 600;
      const spread = Math.min(len - 1, isMob ? 3 : 4);
      const step = (cards[0].offsetWidth || 300) * (isMob ? 0.55 : 0.42);
      cards.forEach((card, i) => {
        const off = i - fanActive;
        const abs = Math.abs(off);
        const vis = abs <= spread + 1;
        card.style.display = vis ? '' : 'none';
        card.classList.toggle('active', off === 0);
        if (!vis) return;
        const dir = off > 0 ? 1 : -1;
        const x = off * step * (1 - abs * 0.06);
        const scale = 1 - abs * 0.07;
        card.style.transform = off === 0 ? 'translateX(0) scale(1)' : `translateX(${x}px) scale(${Math.max(0.75, scale)})`;
        card.style.zIndex = 10 - abs;
        card.style.opacity = abs > spread ? 0 : Math.max(0.35, 1 - abs * 0.18);
        card.classList.toggle('inactive', off !== 0);
      });
      fanDots.querySelectorAll('.fan-dot').forEach((d, j) => d.classList.toggle('active', j === fanActive));
    }
    let fanActive = 0;
    let fanTimer = null;
    function fGo(i) { if (i < 0 || i >= fdata.length || i === fanActive) return; fanActive = i; fLayout(); fRestart(); }
    function fNext() { fGo((fanActive + 1) % fdata.length); }
    function fStart() { fStop(); fanTimer = setInterval(fNext, 4500); }
    function fStop() { if (fanTimer) { clearInterval(fanTimer); fanTimer = null; } }
    function fRestart() { fStart(); }
    fdata.forEach((item, i) => {
      const c = document.createElement('div');
      c.className = 'fan-card' + (i === 0 ? ' active' : '') + (i !== 0 ? ' inactive' : '');
      c.dataset.i = i;
      c.innerHTML = `<div class="fan-card-body"><div class="fan-card-num">${item.n}</div><div class="fan-card-title">${ft(item.k)}</div><div class="fan-card-desc">${ft(item.d)}</div></div>`;
      c.addEventListener('click', () => fGo(i));
      fanStage.appendChild(c);
      const d = document.createElement('button');
      d.className = 'fan-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Card ' + (i + 1));
      d.addEventListener('click', (e) => { e.stopPropagation(); fGo(i); });
      fanDots.appendChild(d);
    });
    fanStage.addEventListener('mouseenter', fStop);
    fanStage.addEventListener('mouseleave', fStart);
    fanDots.addEventListener('mouseenter', fStop);
    fanDots.addEventListener('mouseleave', fStart);
    window.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') fGo((fanActive - 1 + fdata.length) % fdata.length); if (e.key === 'ArrowRight') fNext(); });
    let fRAF = null;
    window.addEventListener('resize', () => { if (!fRAF) { fRAF = requestAnimationFrame(() => { fLayout(); fRAF = null; }); } });
    new MutationObserver(() => {
      const cards = fanStage.querySelectorAll('.fan-card');
      fdata.forEach((item, i) => {
        if (cards[i]) {
          const t = cards[i].querySelector('.fan-card-title');
          const d = cards[i].querySelector('.fan-card-desc');
          if (t) t.textContent = ft(item.k);
          if (d) d.textContent = ft(item.d);
        }
      });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    fLayout();
    fStart();
  }

  // BREAKABLE CARDS (home page)
  const brGrid = document.getElementById('approachGridHome');
  if (brGrid) {
    function bt(key) {
      const lang = localStorage.getItem('dentavia-lang') || 'en';
      const I = window.DENTAVIA_I18N;
      if (!I) return '';
      for (const l of [lang, 'en']) { const d = I[l]; if (d && d[key] !== undefined) return d[key]; }
      return '';
    }
    const brData = [
      { letter: 'A', title: 'about.approach.0.title', snippet: 'about.approach.0.snippet', backTitle: 'about.approach.0.backTitle', backText: 'about.approach.0.backText' },
      { letter: 'B', title: 'about.approach.1.title', snippet: 'about.approach.1.snippet', backTitle: 'about.approach.1.backTitle', backText: 'about.approach.1.backText' },
      { letter: 'C', title: 'about.approach.2.title', snippet: 'about.approach.2.snippet', backTitle: 'about.approach.2.backTitle', backText: 'about.approach.2.backText' },
      { letter: 'D', title: 'about.approach.3.title', snippet: 'about.approach.3.snippet', backTitle: 'about.approach.3.backTitle', backText: 'about.approach.3.backText' },
    ];
    const brStates = brData.map(() => ({ state: 'idle', crackProgress: 0, crackTimer: null }));
    function brClearCracks(cracks) { cracks.forEach(p => { p.style.opacity = '0'; }); }
    function brReset(card, st, cracks, bar) {
      if (st.crackTimer) clearInterval(st.crackTimer);
      st.state = 'idle'; st.crackProgress = 0;
      card.classList.remove('cracking', 'open');
      brClearCracks(cracks);
      bar.style.width = '0%';
      bar.classList.remove('damaged');
    }
    brData.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'break-card';
      card.dataset.i = i;
      card.innerHTML = `<div class="break-card-inner"><div class="break-card-front"><div class="break-letter">${item.letter}</div><div class="break-title">${bt(item.title)}</div><div class="break-snippet">${bt(item.snippet)}</div><span class="break-hint">${bt('about.approach.hint')}</span></div><div class="break-card-back"><div class="break-back-title">${bt(item.backTitle)}</div><div class="break-back-text">${bt(item.backText)}</div><button class="break-close">${bt('about.approach.close')}</button></div></div><svg class="break-crack" viewBox="0 0 200 200" preserveAspectRatio="none"><path d="M0 0 L40 20 L30 60 L70 80 L50 120 L90 150 L80 200" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M200 0 L170 30 L180 70 L140 90 L160 140 L120 180 L130 200" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 120 L50 110 L40 80 L80 60 L60 30" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><div class="break-bar" style="width:0%"></div>`;
      const st = brStates[i];
      const cracks = card.querySelectorAll('.break-crack path');
      const bar = card.querySelector('.break-bar');
      card.addEventListener('click', (e) => {
        if (e.target.closest('.break-close')) { e.stopPropagation(); brReset(card, st, cracks, bar); return; }
        if (st.state !== 'idle') return;
        st.state = 'cracking';
        card.classList.add('cracking');
        brClearCracks(cracks);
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
            st.state = 'open';
            card.classList.remove('cracking');
            card.classList.add('open');
          }
        }, 80);
      });
      const close = card.querySelector('.break-close');
      if (close) close.addEventListener('click', (e) => { e.stopPropagation(); brReset(card, st, cracks, bar); });
      let dragX = 0, dragging = false;
      card.addEventListener('mousedown', (e) => { if (st.state !== 'idle' || e.target.closest('.break-close')) return; dragX = e.clientX; dragging = true; });
      window.addEventListener('mousemove', (e) => { if (!dragging || st.state !== 'idle') return; if (Math.abs(e.clientX - dragX) > 30) { dragging = false; card.click(); } });
      window.addEventListener('mouseup', () => { dragging = false; });
      brGrid.appendChild(card);
    });
    new MutationObserver(() => {
      const cards = brGrid.querySelectorAll('.break-card');
      brData.forEach((item, i) => {
        if (!cards[i]) return;
        const els = cards[i].querySelectorAll('.break-title, .break-snippet, .break-hint, .break-back-title, .break-back-text, .break-close');
        if (els[0]) els[0].textContent = bt(item.title);
        if (els[1]) els[1].textContent = bt(item.snippet);
        if (els[2]) els[2].textContent = bt('about.approach.hint');
        if (els[3]) els[3].textContent = bt(item.backTitle);
        if (els[4]) els[4].textContent = bt(item.backText);
        if (els[5]) els[5].textContent = bt('about.approach.close');
      });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  // LOADER
  const loader = document.getElementById('loader');
  const fill = document.querySelector('.loader-bar-fill');
  if (loader && fill) {
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => {
      fill.style.transition = 'width 0.6s ease';
      fill.style.width = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.documentElement.style.overflow = '';
      }, 700);
    }, 100);
  }
})();
