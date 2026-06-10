/* Dentavia — journal page (journal.html) + articles
   - chip filter
   - reading progress bar
*/
(() => {
  'use strict';

  // CHIP FILTER
  const chips = Array.from(document.querySelectorAll('.chip[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.article-card[data-cat]'));
  if (chips.length && cards.length) {
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const f = chip.dataset.filter;
        chips.forEach(c => c.classList.toggle('active', c === chip));
        cards.forEach(card => {
          const cat = card.dataset.cat;
          card.style.display = (f === 'all' || cat === f) ? '' : 'none';
        });
      });
    });
  }

  // READING PROGRESS
  const readBar = document.getElementById('readingProgress');
  if (readBar) {
    const article = document.querySelector('.article-body');
    if (article) {
      function update() {
        const r = article.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const passed = Math.max(0, Math.min(total, -r.top));
        const p = total > 0 ? (passed / total) * 100 : 0;
        readBar.style.width = p + '%';
      }
      window.addEventListener('scroll', update, { passive: true });
      update();
    }
  }
})();
