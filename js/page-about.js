/* Dentavia — about page (about.html)
   - photo stack team interaction
   - breakable cards
*/
(() => {
  'use strict';

  // PHOTO STACK with detail panel
  (function initPhotoStack() {
    const stage = document.getElementById('pstackStageAbout');
    const detail = document.getElementById('pstackDetail');
    const detailInner = document.getElementById('pstackDetailInner');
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

    function renderDetail(i) {
      if (i < 0 || !detail || !detailInner) { if (detail) detail.style.display = 'none'; return; }
      const card = cards[i];
      if (!card) return;
      try {
        const d = JSON.parse(card.dataset.detail);
        const creds = d.credentials || [];
        let credHtml = '';
        if (creds.length) {
          credHtml = '<div class="pstack-d-creds">';
          creds.forEach(c => {
            const k = Object.keys(c)[0];
            credHtml += `<div><dt>${k}</dt><dd>${c[k]}</dd></div>`;
          });
          credHtml += '</div>';
        }
        detailInner.innerHTML = `
          <h3>${d.name || ''}</h3>
          <p class="pstack-d-spec">${d.spec || ''}</p>
          <p class="pstack-d-bio">${d.bio || ''}</p>
          ${credHtml}
          ${d.bio2 ? `<p class="pstack-d-bio2">${d.bio2}</p>` : ''}
          ${d.bio3 ? `<p class="pstack-d-bio2">${d.bio3}</p>` : ''}
          <button class="pstack-d-close">Close</button>
        `;
        const closeBtn = detailInner.querySelector('.pstack-d-close');
        if (closeBtn) closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          selected = -1;
          isSpread = false;
          detail.style.display = 'none';
          layout();
        });
        detail.style.display = '';
        requestAnimationFrame(() => detail.style.opacity = '1');
      } catch(e) {
        detail.style.display = 'none';
      }
    }

    const layout = () => {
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
    };

    if (!isTouch) {
      stage.addEventListener('mouseenter', () => { isSpread = true; layout(); });
      stage.addEventListener('mouseleave', () => { if (selected < 0) { isSpread = false; layout(); } });
    } else {
      stage.addEventListener('click', (e) => {
        if (e.target.closest('.pstack-card')) return;
        if (selected >= 0) { selected = -1; isSpread = false; layout(); if (detail) detail.style.display = 'none'; }
        else { isSpread = !isSpread; layout(); }
      });
    }

    cards.forEach((card, i) => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        if (selected === i) {
          selected = -1;
          isSpread = false;
          if (detail) detail.style.display = 'none';
        } else {
          selected = i;
          isSpread = true;
          renderDetail(i);
        }
        layout();
      });
    });

    setTimeout(layout, 100);
    let raf = null;
    window.addEventListener('resize', () => { if (!raf) { raf = requestAnimationFrame(() => { layout(); raf = null; }); } });
  })();

  // BREAKABLE CARDS (about page)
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
