const catalog = document.querySelector('.games');
const games = [...catalog.querySelectorAll('.game')];
const search = document.querySelector('#search');
const views = document.querySelectorAll('.views button');

function normalize(text) {
  return text.toLowerCase().replace(/[\s_-]/g, '');
}

function filterGames() {
  const query = normalize(search.value);
  let visible = 0;
  for (const game of games) {
    const info = game.querySelector('.info').textContent;
    game.hidden = !normalize(info + game.dataset.search).includes(query);
    if (!game.hidden) visible++;
  }
  document.querySelector('#count').textContent = visible;
  document.querySelector('.no-results').hidden = visible > 0;
}

search.addEventListener('input', filterGames);
window.addEventListener('pageshow', filterGames);
for (const button of views) {
  button.addEventListener('click', () => {
    catalog.dataset.view = button.dataset.view;
    for (const view of views) view.setAttribute('aria-pressed', view === button);
  });
}
document.querySelector('.catalog-tools').hidden = false;

document.addEventListener('click', event => {
  for (const menu of catalog.querySelectorAll('details[open]')) {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  }
});
document.addEventListener('keydown', event => {
  const menu = catalog.querySelector('details[open]');
  if (event.key === 'Escape' && menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
