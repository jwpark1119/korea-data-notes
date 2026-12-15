(function () {
  const bar = document.querySelector('.dp-filter');
  if (!bar) return;
  const buttons = [...bar.querySelectorAll('button[data-filter]')];
  const posts = [...document.querySelectorAll('.dp-post')];
  bar.hidden = false;
  bar.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    posts.forEach(p => p.hidden = Boolean(button.dataset.filter) && p.dataset.topic !== button.dataset.filter);
  });
})();
