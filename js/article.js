/* Dentavia — article page (article.html)
   Renders an article from window.DENTAVIA_I18N based on ?id=N
*/
(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const id = params.get('id') || '0';
  const I18N = window.DENTAVIA_I18N || { en: {} };

  function lookup(lang, key) {
    const d = I18N[lang] || I18N.en;
    if (d[key] !== undefined) return d[key];
    if (d['home.' + key] !== undefined) return d['home.' + key];
    return (I18N.en && I18N.en[key]) || '';
  }

  function getDict(lang) {
    if (!I18N[lang]) lang = 'en';
    return I18N[lang];
  }

  const lang = localStorage.getItem('dentavia-lang') || 'en';
  document.documentElement.lang = lang;

  function t(key) { return lookup(lang, key); }

  // simple-escape
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function getArticleData() {
    const articleKey = `article.${id}`;
    const dict = getDict(lang);
    const enDict = I18N.en || {};

    function get(k) {
      if (dict[k] !== undefined) return dict[k];
      if (enDict[k] !== undefined) return enDict[k];
      return '';
    }

    return {
      kicker: get(articleKey + '.kicker'),
      title:  get(articleKey + '.title'),
      image:  getArticleImage(id),
    };
  }

  function getArticleImage(i) {
    const images = [
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=2000&q=85',
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=2000&q=85',
      'https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=2000&q=85',
    ];
    return images[parseInt(i, 10) % images.length];
  }

  // The article body is a fixed sequence: lede, p1, p2, h1, p3, p4, quote, h2, p5, p6, closing
  function renderBody() {
    const articleKey = `article.${id}`;
    const seq = [
      { type: 'lede',    key: '.lede' },
      { type: 'p',       key: '.p1' },
      { type: 'p',       key: '.p2' },
      { type: 'h2',      key: '.h1' },
      { type: 'p',       key: '.p3' },
      { type: 'p',       key: '.p4' },
      { type: 'quote',   key: '.quote' },
      { type: 'h2',      key: '.h2' },
      { type: 'p',       key: '.p5' },
      { type: 'p',       key: '.p6' },
      { type: 'p',       key: '.closing' },
    ];

    const dict = getDict(lang);
    const enDict = I18N.en || {};
    function get(k) {
      const fullKey = articleKey + k;
      return (dict[fullKey] !== undefined ? dict[fullKey] : enDict[fullKey]) || '';
    }

    return seq.map(({ type, key }) => {
      const v = get(key);
      if (!v) return '';
      if (type === 'lede')    return `<p class="lede">${esc(v)}</p>`;
      if (type === 'p')       return `<p>${esc(v)}</p>`;
      if (type === 'h2')      return `<h2>${esc(v)}</h2>`;
      if (type === 'quote')   return `<blockquote>${esc(v)}</blockquote>`;
      return '';
    }).join('\n');
  }

  const data = getArticleData();

  // Populate the page
  const img = document.getElementById('articleHeroImg');
  if (img) img.src = data.image;

  const titleEl = document.getElementById('articleHeroTitle');
  if (titleEl) titleEl.textContent = data.title;

  const kickerEl = document.getElementById('articleKicker');
  if (kickerEl) kickerEl.textContent = data.kicker;

  const titleHeadEl = document.getElementById('articleTitleHead');
  if (titleHeadEl) titleHeadEl.textContent = data.title;

  const bodyEl = document.getElementById('articleBody');
  if (bodyEl) bodyEl.innerHTML = renderBody();

  // Document title
  if (data.title) document.title = `${data.title} — Dentavia Journal`;
})();
