/* Dentavia — shared across all pages
   - i18n apply (with home.* prefix fallback for unprefixed home page keys)
   - header scroll, dark-section detection, active nav
   - scroll progress, mobile menu, smooth scroll, lang switch
   - reveal animations, cookie banner, magnetic buttons
*/
(() => {
  'use strict';

  const I18N = window.DENTAVIA_I18N || { en: {} };
  let currentLang = localStorage.getItem('dentavia-lang') || 'en';

  function lookup(lang, key) {
    const d = I18N[lang];
    if (d && d[key] !== undefined) return d[key];
    if (d && d['home.' + key] !== undefined) return d['home.' + key];
    const e = I18N.en;
    if (e && e[key] !== undefined) return e[key];
    if (e && e['home.' + key] !== undefined) return e['home.' + key];
    return undefined;
  }

  function applyLang(lang) {
    if (!I18N[lang]) lang = 'en';
    currentLang = lang;
    localStorage.setItem('dentavia-lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = lookup(lang, el.dataset.i18n);
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const v = lookup(lang, el.dataset.i18nHtml);
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const v = lookup(lang, el.dataset.i18nPlaceholder);
      if (v !== undefined) el.placeholder = v;
    });
    document.querySelectorAll('.lang-switch button[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  // page name from <body data-page="..."> or filename
  const body = document.body;
  const pageName = body.dataset.page
    || (location.pathname.endsWith('/') || location.pathname.endsWith('index.html') ? 'home'
        : location.pathname.split('/').pop().replace('.html', ''));

  const sectionBgs = {
    home:     { hero: 'dark', about: 'light', services: 'light', process: 'light', tech: 'light', team: 'light', philosophy: 'light', results: 'dark', testimonials: 'light', faq: 'light', contact: 'light' },
    services: { head: 'dark', journey: 'light', tabs: 'light', investment: 'light', faq: 'light', cta: 'light' },
    about:    { head: 'dark', story: 'light', timeline: 'light', values: 'light', team: 'light', crew: 'light' },
    results:  { head: 'dark', featured: 'light', test: 'light', ref: 'light' },
    journal:  { head: 'dark', articles: 'light' },
    contact:  { head: 'dark', form: 'light', visit: 'light', team: 'light', urgent: 'light' },
  };
  const bgMap = sectionBgs[pageName] || {};
  const firstSectionId = Object.keys(bgMap)[0] || '';

  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const sections = document.querySelectorAll('main [id], main section[id], footer');
  const navLinks = document.querySelectorAll('.header .nav a');

  let currentSection = firstSectionId;
  function updateHeader() {
    if (!header) return;
    const scrollY = window.scrollY;
    const isScrolled = scrollY > 60;
    header.classList.toggle('scrolled', isScrolled);
    if (!isScrolled) {
      const bg = bgMap[currentSection] || 'light';
      header.classList.toggle('over-dark', bg === 'dark');
    } else {
      header.classList.remove('over-dark');
    }
  }

  function updateActiveNav() {
    let bestId = currentSection;
    let bestRatio = 0;
    sections.forEach(s => {
      if (!s.id) return;
      const r = s.getBoundingClientRect();
      const top = Math.max(0, -r.top);
      const visible = Math.min(r.height, window.innerHeight - r.top) - top;
      const ratio = Math.max(0, visible / window.innerHeight);
      if (ratio > bestRatio) { bestRatio = ratio; bestId = s.id; }
    });
    if (bestId !== currentSection) {
      currentSection = bestId;
      updateHeader();
    }
    navLinks.forEach(a => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('active', href === '#' + bestId);
    });
  }

  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? (window.scrollY / h) * 100 : 0;
    scrollProgress.style.width = p + '%';
  }

  let scrollRaf = null;
  window.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      updateActiveNav();
      updateHeader();
      updateScrollProgress();
      scrollRaf = null;
    });
  }, { passive: true });

  function getHeaderHeight() {
    return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76;
  }
  function smoothScrollTo(target) {
    const headerH = getHeaderHeight();
    const y = target.getBoundingClientRect().top + window.scrollY - headerH + 1;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  function closeMobileMenu() {
    if (!burger || !mobileMenu) return;
    burger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
  function openMobileMenu() {
    if (!burger || !mobileMenu) return;
    burger.classList.add('active');
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  if (burger && mobileMenu) {
    burger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileMenu.classList.contains('active')) closeMobileMenu();
      else openMobileMenu();
    });
  }

  document.addEventListener('click', (e) => {
    const langBtn = e.target.closest('.lang-switch button[data-lang]');
    if (langBtn) {
      e.preventDefault();
      applyLang(langBtn.dataset.lang);
      return;
    }
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#' || href.length < 2) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    smoothScrollTo(target);
    closeMobileMenu();
  });

  // REVEAL
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const siblings = el.parentElement
          ? el.parentElement.querySelectorAll(':scope > .reveal')
          : [];
        let idx = 0;
        siblings.forEach((s, i) => { if (s === el) idx = i; });
        setTimeout(() => el.classList.add('in'), idx * 90);
        revealObs.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  // COOKIE
  const cookie = document.getElementById('cookie');
  const cookieAccept = document.getElementById('cookieAccept');
  const cookieReject = document.getElementById('cookieReject');
  if (cookie) {
    if (!localStorage.getItem('dentavia-cookie')) {
      setTimeout(() => cookie.classList.add('show'), 1200);
    }
    const dismiss = (val) => {
      localStorage.setItem('dentavia-cookie', val);
      cookie.classList.remove('show');
    };
    if (cookieAccept) cookieAccept.addEventListener('click', () => dismiss('accepted'));
    if (cookieReject) cookieReject.addEventListener('click', () => dismiss('rejected'));
  }

  // MAGNETIC BUTTONS
  if (window.matchMedia('(min-width: 901px)').matches) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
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

  // INIT
  applyLang(currentLang);
  updateHeader();
  updateActiveNav();
  updateScrollProgress();
})();
