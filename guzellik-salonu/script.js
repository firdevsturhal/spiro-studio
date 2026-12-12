(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  }));
  const dialog = document.getElementById('booking-dialog');
  document.getElementById('booking-open')?.addEventListener('click', () => dialog?.showModal());
  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  const date = document.querySelector('input[type="date"]');
  if (date) date.min = new Date().toLocaleDateString('en-CA');
  document.getElementById('booking-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    document.getElementById('booking-result').textContent = `${data.get('name')} için ${data.get('date')} tarihinde ${data.get('service')} talebi önizlendi. Bu bir demodur; bilgiler hiçbir yere gönderilmedi.`;
  });
})();
