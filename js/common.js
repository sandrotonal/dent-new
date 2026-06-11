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
    document.dispatchEvent(new CustomEvent('dentavia-lang-change', { detail: { lang } }));
  }

  // page name from <body data-page="..."> or filename
  const body = document.body;
  const pageName = body.dataset.page
    || (location.pathname.endsWith('/') || location.pathname.endsWith('index.html') ? 'home'
        : location.pathname.split('/').pop().replace('.html', ''));

  const sectionBgs = {
    home:     { hero: 'dark', about: 'light', services: 'light', visualStack: 'light', process: 'light', tech: 'light', team: 'light', philosophy: 'light', results: 'dark', testimonials: 'light', faq: 'light', contact: 'light' },
    services: { head: 'dark', journey: 'light', visual: 'light', tabs: 'light', investment: 'light', faq: 'light', cta: 'light' },
    about:    { head: 'dark', story: 'light', timeline: 'light', values: 'light', team: 'light', crew: 'light', approach: 'light', cta: 'light' },
    results:  { head: 'dark', featured: 'light', test: 'light', ref: 'light', cta: 'light' },
    journal:  { head: 'dark', articles: 'light' },
    contact:  { head: 'dark', form: 'light', visit: 'light', team: 'light', urgent: 'light', cta: 'light' },
  };
  const bgMap = sectionBgs[pageName] || {};
  const firstSectionId = Object.keys(bgMap)[0] || '';

  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const sections = document.querySelectorAll('main [id], main section[id], footer');
  const navLinks = document.querySelectorAll('.header .nav a');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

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

  function getActiveHrefs(bestId) {
    const activeSet = new Set();
    if (pageName === 'home') {
      // On homepage, only highlight links that point TO the homepage itself
      // i.e. index.html#process and index.html#faq
      if (bestId === 'process') activeSet.add('index.html#process');
      if (bestId === 'faq')     activeSet.add('index.html#faq');
    } else {
      if (pageName === 'about')    activeSet.add('about.html');
      if (pageName === 'services') activeSet.add('services.html');
      if (pageName === 'results')  activeSet.add('results.html');
      if (pageName === 'journal')  activeSet.add('journal.html');
      if (pageName === 'contact')  activeSet.add('contact.html');
    }
    return activeSet;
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

    const activeSet = getActiveHrefs(bestId);

    function applyActive(links) {
      links.forEach(a => {
        const href = a.getAttribute('href') || '';
        // Match full href or just the filename part
        const filename = href.split('/').pop();
        a.classList.toggle('active', activeSet.has(href) || activeSet.has(filename));
      });
    }
    applyActive(navLinks);
    applyActive(mobileNavLinks);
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
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;

    // Close mobile menu whenever ANY nav link is clicked
    const isNavLink = a.closest('.mobile-nav') || a.closest('.header .nav');
    if (isNavLink) {
      closeMobileMenu();
    }

    // Smooth-scroll ONLY for pure same-page #hash anchors (e.g. href="#contact")
    if (href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        smoothScrollTo(target);
        return;
      }
    }

    // For links like "index.html#process" or "about.html#team" — if we are already
    // on the target page, smooth-scroll; otherwise let the browser navigate normally.
    const hashIdx = href.indexOf('#');
    if (hashIdx !== -1 && !href.startsWith('#')) {
      const pathPart = href.substring(0, hashIdx);
      const hashPart = href.substring(hashIdx);
      const normalizedPath = pathPart.split('/').pop() || 'index.html';
      const currentPath = (window.location.pathname.split('/').pop() || 'index.html');
      if (normalizedPath === currentPath) {
        const target = document.querySelector(hashPart);
        if (target) {
          e.preventDefault();
          smoothScrollTo(target);
          return;
        }
      }
      // Different page — let browser navigate (do nothing, default behavior)
    }

    // All other links (about.html, services.html, journal.html, contact.html, etc.)
    // navigate normally to their own pages — no interception.
  });

  // REVEAL (existing)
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

  // REVEAL-SPRING (blur + scale reveal)
  const springObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        springObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal-spring').forEach(el => springObs.observe(el));

  // STAGGER-CHILDREN
  const staggerObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        staggerObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.stagger-children').forEach(el => staggerObs.observe(el));

  // STAT COUNTER animate numbers up
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = value >= 1000 ? value.toLocaleString() : String(value);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target >= 1000 ? target.toLocaleString() : String(target);
    }
    requestAnimationFrame(step);
  }
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-count]').forEach(animateCount);
        countObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.stats-bar').forEach(el => countObs.observe(el));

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

  // INIT
  applyLang(currentLang);
  updateHeader();
  updateActiveNav();
  updateScrollProgress();

  if (window.location.hash) {
    const hash = window.location.hash;
    setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) {
        smoothScrollTo(target);
      }
    }, 180);
  }
})();
