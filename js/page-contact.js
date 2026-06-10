/* Dentavia — contact page (contact.html)
   - form submit -> thanks overlay
*/
(() => {
  'use strict';

  const form = document.getElementById('formEl');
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
})();
