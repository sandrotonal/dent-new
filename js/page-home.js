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

  // LOADER (handled by common.js)
})();
