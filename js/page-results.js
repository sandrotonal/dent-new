/* Dentavia — results page (results.html)
   - case study hover image reveal
*/
(() => {
  'use strict';

  // Hover image reveal (fixed floating image)
  const revealImg = document.createElement('div');
  revealImg.className = 'hover-reveal-img';
  document.body.appendChild(revealImg);

  if (window.matchMedia('(min-width: 901px)').matches) {
    document.querySelectorAll('.case-study').forEach(card => {
      const url = card.dataset.img;
      if (!url) return;
      card.addEventListener('mouseenter', () => {
        revealImg.style.backgroundImage = `url(${url})`;
        revealImg.classList.add('show');
      });
      card.addEventListener('mousemove', (e) => {
        revealImg.style.left = e.clientX + 'px';
        revealImg.style.top = e.clientY + 'px';
      });
      card.addEventListener('mouseleave', () => {
        revealImg.classList.remove('show');
      });
    });
  }
})();
