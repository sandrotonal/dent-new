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
    const cards = Array.from(fanStage.querySelectorAll('.fan-card'));
    const dots = Array.from(fanDots.querySelectorAll('.fan-dot'));
    const len = cards.length;
    let fanActive = 0;
    let fanTimer = null;

    function measureMaxHeight() {
      // Force all cards visible & unstyled for measurement
      cards.forEach(c => {
        c.style.display = '';
        c.style.transform = 'none';
        c.style.opacity = '1';
        c.style.position = 'absolute';
      });
      // Force reflow
      fanStage.style.height = 'auto';
      void fanStage.offsetHeight;
      let maxH = 0;
      cards.forEach(c => { if (c.offsetHeight > maxH) maxH = c.offsetHeight; });
      return maxH;
    }

    function fLayout() {
      if (!len) return;
      const isMob = window.innerWidth <= 600;
      const spread = Math.min(len - 1, isMob ? 3 : 4);
      const cardW = cards[0].offsetWidth || (isMob ? 240 : 420);
      const step = cardW * (isMob ? 0.52 : 0.42);

      const maxHeight = measureMaxHeight();
      if (maxHeight > 0) {
        fanStage.style.height = maxHeight + 'px';
      }

      cards.forEach((card, i) => {
        const off = i - fanActive;
        const abs = Math.abs(off);
        const vis = abs <= spread + 1;
        card.style.display = vis ? '' : 'none';
        card.classList.toggle('active', off === 0);
        if (!vis) { card.style.transform = ''; card.style.opacity = '0'; return; }
        const x = off * step * (1 - abs * 0.06);
        const scale = 1 - abs * 0.07;
        card.style.transform = off === 0 ? 'translateX(0) scale(1)' : `translateX(${x}px) scale(${Math.max(0.75, scale)})`;
        card.style.zIndex = 10 - abs;
        card.style.opacity = abs > spread ? '0' : String(Math.max(0.35, 1 - abs * 0.18));
        card.classList.toggle('inactive', off !== 0);
        card.style.position = 'absolute';
      });
      dots.forEach((d, j) => d.classList.toggle('active', j === fanActive));
    }

    function fGo(i) { if (i < 0 || i >= len || i === fanActive) return; fanActive = i; fLayout(); fRestart(); }
    function fNext() { fGo((fanActive + 1) % len); }
    function fStart() { fStop(); fanTimer = setInterval(fNext, 4500); }
    function fStop() { if (fanTimer) { clearInterval(fanTimer); fanTimer = null; } }
    function fRestart() { fStart(); }

    cards.forEach((c, i) => { c.addEventListener('click', () => fGo(i)); });
    dots.forEach((d, i) => { d.addEventListener('click', (e) => { e.stopPropagation(); fGo(i); }); });

    fanStage.addEventListener('mouseenter', fStop);
    fanStage.addEventListener('mouseleave', fStart);
    fanDots.addEventListener('mouseenter', fStop);
    fanDots.addEventListener('mouseleave', fStart);

    // Swipe support
    let swipeStartX = 0;
    fanStage.addEventListener('touchstart', (e) => { swipeStartX = e.touches[0].clientX; }, { passive: true });
    fanStage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - swipeStartX;
      if (Math.abs(dx) > 40) { if (dx < 0) fNext(); else fGo((fanActive - 1 + len) % len); }
    }, { passive: true });

    window.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') fGo((fanActive - 1 + len) % len); if (e.key === 'ArrowRight') fNext(); });

    let fRAF = null;
    window.addEventListener('resize', () => {
      if (!fRAF) { fRAF = requestAnimationFrame(() => { fLayout(); fRAF = null; }); }
    });

    document.addEventListener('dentavia-lang-change', () => { setTimeout(fLayout, 80); });

    // Initial layout — run once now and again after full load (fonts etc.)
    requestAnimationFrame(() => {
      fLayout();
      fStart();
    });
    window.addEventListener('load', () => {
      requestAnimationFrame(() => fLayout());
    });
  }

  // PHOTO STACK (home page)
  (function initPhotoStack() {
    const stage = document.getElementById('pstackStageHome');
    if (!stage) return;
    const cards = Array.from(stage.querySelectorAll('.pstack-card'));
    const len = cards.length;
    if (!len) return;

    let isSpread = false;
    let selected = -1;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    function getCw() {
      if (cards[0] && cards[0].offsetWidth > 0) {
        return cards[0].offsetWidth;
      }
      return window.innerWidth <= 600 ? 110 : 190;
    }

    function layout() {
      const cw = getCw();
      const vis = Math.min(len, 4);
      const isMob = window.innerWidth <= 600;
      const gap = isMob ? 15 : 30;

      if (isSpread) {
        const angleStep = isMob ? 16 : 24;
        const radius = isMob ? cw * 0.75 : cw * 0.95;
        const mid = (vis - 1) / 2;
        cards.forEach((card, i) => {
          if (i >= vis) { card.style.opacity = '0'; card.style.pointerEvents = 'none'; return; }
          const a = (i - mid) * angleStep * (Math.PI / 180);
          const x = Math.sin(a) * radius;
          const y = -(Math.cos(a) * radius * 0.25) + radius * 0.2;
          const rot = (i - mid) * 4;
          card.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rot}deg)`;
          card.style.opacity = '1';
          card.style.pointerEvents = 'auto';
          card.style.zIndex = i === selected ? 20 : 10 - i;
        });
      } else {
        cards.forEach((card, i) => {
          const off = i - (selected >= 0 ? selected : 0);
          const x = off * 8;
          const rot = off * 3;
          const scale = Math.max(0.85, 1 - Math.abs(off) * 0.04);
          card.style.transform = `translate(calc(-50% + ${x}px), -50%) rotate(${rot}deg) scale(${scale})`;
          card.style.zIndex = selected >= 0 && i === selected ? 20 : 10 - Math.abs(off);
          card.style.opacity = String(Math.max(0.5, 1 - Math.abs(off) * 0.12));
          card.style.pointerEvents = 'auto';
        });
      }
    }

    if (!isTouch) {
      stage.addEventListener('mouseenter', () => { isSpread = true; layout(); });
      stage.addEventListener('mouseleave', () => { if (selected < 0) { isSpread = false; layout(); } });
    } else {
      stage.addEventListener('click', (e) => {
        if (e.target.closest('.pstack-card')) return;
        if (selected >= 0) { selected = -1; isSpread = false; layout(); }
        else { isSpread = !isSpread; layout(); }
      });
    }

    cards.forEach((card, i) => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isTouch) {
          if (selected === i) { selected = -1; isSpread = false; }
          else { selected = i; isSpread = true; }
          layout();
          return;
        }
        if (selected === i) { selected = -1; }
        else { selected = i; isSpread = true; }
        layout();
      });
    });

    setTimeout(layout, 100);
    let raf = null;
    window.addEventListener('resize', () => { if (!raf) { raf = requestAnimationFrame(() => { layout(); raf = null; }); } });
  })();

  // BREAKABLE CARDS (home page)
  const brGrid = document.getElementById('approachGridHome');
  if (brGrid) {
    const cards = Array.from(brGrid.querySelectorAll('.break-card'));
    const brStates = cards.map(() => ({ state: 'idle', crackProgress: 0, crackTimer: null }));
    function brClearCracks(cracks) { cracks.forEach(p => { p.style.opacity = '0'; }); }
    function brReset(card, st, cracks, bar) {
      if (st.crackTimer) clearInterval(st.crackTimer);
      st.state = 'idle'; st.crackProgress = 0;
      card.classList.remove('cracking', 'open');
      brClearCracks(cracks);
      bar.style.width = '0%';
      bar.classList.remove('damaged');
    }
    cards.forEach((card, i) => {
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
    });
  }

})();
