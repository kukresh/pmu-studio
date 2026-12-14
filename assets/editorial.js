(() => {
  const menu = document.querySelector('.mobile-nav');
  menu?.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu?.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  const form = document.querySelector('#course-inquiry');
  if (!form) return;
  const course = form.querySelector('#course');
  const output = form.querySelector('#inquiry-text');
  const status = form.querySelector('#copy-status');
  const render = () => { output.value = 'Здравствуйте, Ирина! Меня интересует обучение: ' + course.value + '. Подскажите, пожалуйста, ближайшие даты и стоимость.'; status.textContent = ''; };
  course.addEventListener('change', render);
  form.addEventListener('submit', e => e.preventDefault());
  form.querySelector('#copy-inquiry').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(output.value); status.textContent = 'Скопировано. Вставьте текст в сообщение Ирине.'; }
    catch { output.select(); status.textContent = 'Выделенный текст можно скопировать вручную.'; }
  });
  render(); form.hidden = false;
})();
