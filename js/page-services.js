/* Dentavia — services page (services.html)
   - tab interface (no card, letter markers)
*/
(() => {
  'use strict';

  const tabsRoot = document.getElementById('tabs');
  if (!tabsRoot) return;

  const tabBtns = Array.from(tabsRoot.querySelectorAll('.tab-btn'));
  const tabPanes = Array.from(tabsRoot.querySelectorAll('.tab-pane'));

  function activate(i) {
    tabBtns.forEach((b, j) => {
      b.classList.toggle('active', j === i);
      b.setAttribute('aria-selected', j === i ? 'true' : 'false');
    });
    tabPanes.forEach((p, j) => {
      p.classList.toggle('active', j === i);
    });
  }

  tabBtns.forEach((btn, i) => {
    btn.addEventListener('click', (e) => { e.preventDefault(); activate(i); });
    btn.addEventListener('mouseenter', () => {
      if (window.matchMedia('(min-width: 901px)').matches) activate(i);
    });
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
  });
})();
