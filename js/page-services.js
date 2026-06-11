/* Dentavia — services page (services.html)
   - tab interface (hover activate on desktop)
   - treatment picker (tpicker) — replaces fan-stack, zero layout shift
*/
(() => {
  'use strict';

  // ---- TABS ----
  const tabsRoot = document.getElementById('tabs');
  if (tabsRoot) {
    const tabBtns  = Array.from(tabsRoot.querySelectorAll('.tabs-nav-item'));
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

  // ---- TREATMENT PICKER ----
  const tpicker = document.getElementById('tpicker');
  if (tpicker) {
    const btns      = Array.from(tpicker.querySelectorAll('.tpicker-btn'));
    const panels    = Array.from(tpicker.querySelectorAll('.tpicker-panel'));
    const bar       = document.getElementById('tpickerBar');
    const panelsEl  = document.getElementById('tpickerPanels');
    const total     = btns.length;
    let current     = 0;
    let timer       = null;
    const DURATION  = 5000;

    function goTo(i, restart) {
      const prev  = current;
      current     = ((i % total) + total) % total;
      if (prev === current) return;

      // Panel transition
      const oldPanel = panels[prev];
      const newPanel = panels[current];

      oldPanel.classList.add('leaving');
      oldPanel.classList.remove('active');
      setTimeout(() => oldPanel.classList.remove('leaving'), 450);

      newPanel.classList.add('entering');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        newPanel.classList.add('active');
        newPanel.classList.remove('entering');
      }));

      // Button states
      btns.forEach((b, j) => {
        b.classList.toggle('active', j === current);
        b.setAttribute('aria-selected', j === current ? 'true' : 'false');
      });

      // Reset progress bar
      if (bar) {
        bar.style.transition = 'none';
        bar.style.width = '0%';
        void bar.offsetWidth;
        if (restart !== false) {
          bar.style.transition = `width ${DURATION}ms linear`;
          bar.style.width = '100%';
        }
      }

      if (restart !== false) {
        clearTimeout(timer);
        timer = setTimeout(() => goTo(current + 1, true), DURATION);
      }
    }

    function startAuto() {
      clearTimeout(timer);
      if (bar) {
        bar.style.transition = `width ${DURATION}ms linear`;
        bar.style.width = '100%';
      }
      timer = setTimeout(() => goTo(current + 1, true), DURATION);
    }

    function stopAuto() {
      clearTimeout(timer);
      timer = null;
      if (bar) { bar.style.transition = 'none'; bar.style.width = '0%'; }
    }

    // Click on list buttons
    btns.forEach((btn, i) => {
      btn.addEventListener('click', () => goTo(i, true));
    });

    // Pause on hover
    tpicker.addEventListener('mouseenter', stopAuto);
    tpicker.addEventListener('mouseleave', startAuto);

    // Touch swipe on panel
    let swipeX = 0;
    if (panelsEl) {
      panelsEl.addEventListener('touchstart', (e) => { swipeX = e.touches[0].clientX; }, { passive: true });
      panelsEl.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - swipeX;
        if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1, true);
      }, { passive: true });
    }

    // Keyboard
    tpicker.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1, true); }
      if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')  { e.preventDefault(); goTo(current - 1, true); }
    });

    // Init — panels start stacked, show first
    panels.forEach((p, i) => p.classList.toggle('active', i === 0));
    btns.forEach((b, i) => {
      b.classList.toggle('active', i === 0);
      b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    });
    startAuto();
  }
})();
