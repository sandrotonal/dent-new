/* Dentavia — about page (about.html)
   - breakable cards (BreakableCard adaptation)
*/
(() => {
  'use strict';

  const grid = document.getElementById('approachGrid');
  if (grid) {
    const cards = Array.from(grid.querySelectorAll('.break-card'));
    const cardStates = cards.map(() => ({ state: 'idle', crackProgress: 0, crackTimer: null, fallTimer: null, closeTimer: null }));
    
    cards.forEach((card, i) => {
      const st = cardStates[i];
      const cracks = card.querySelectorAll('.break-crack path');
      const bar = card.querySelector('.break-bar');
      
      function clearCracks() {
        cracks.forEach(p => { p.style.opacity = '0'; });
      }
      
      function resetCard() {
        if (st.crackTimer) clearInterval(st.crackTimer);
        if (st.fallTimer) clearTimeout(st.fallTimer);
        if (st.closeTimer) clearTimeout(st.closeTimer);
        st.state = 'idle';
        st.crackProgress = 0;
        card.classList.remove('cracking', 'open');
        clearCracks();
        bar.style.width = '0%';
        bar.classList.remove('damaged');
      }
      
      function doCrack() {
        if (st.state !== 'idle') return;
        st.state = 'cracking';
        card.classList.add('cracking');
        clearCracks();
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
      }
      
      card.addEventListener('click', (e) => {
        if (e.target.closest('.break-close')) { e.stopPropagation(); resetCard(); return; }
        if (st.state === 'idle') doCrack();
      });
      
      const closeBtn = card.querySelector('.break-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => { e.stopPropagation(); resetCard(); });
      }
      
      // Drag to crack
      let dragStartX = 0, dragging = false;
      card.addEventListener('mousedown', (e) => {
        if (st.state !== 'idle' || e.target.closest('.break-close')) return;
        dragStartX = e.clientX;
        dragging = true;
      });
      window.addEventListener('mousemove', (e) => {
        if (!dragging || st.state !== 'idle') return;
        if (Math.abs(e.clientX - dragStartX) > 30) { dragging = false; doCrack(); }
      });
      window.addEventListener('mouseup', () => { dragging = false; });
    });
  }
})();
