const catalog = document.querySelector('.catalog');
if (catalog) {
  const entries = catalog.querySelectorAll('.entry');
  const search = document.querySelector('#search');
  const views = document.querySelectorAll('.views button');

  function normalize(text) {
    return text.toLowerCase().replace(/[\s_-]/g, '');
  }

  function filterEntries() {
    const query = normalize(search.value);
    let visible = 0;
    for (const entry of entries) {
      const info = entry.querySelector('.info').textContent;
      entry.hidden = !normalize(info + entry.dataset.search).includes(query);
      if (!entry.hidden) visible++;
    }
    document.querySelector('#count').textContent = visible;
    document.querySelector('.no-results').hidden = visible > 0;
  }

  search.addEventListener('input', filterEntries);
  window.addEventListener('pageshow', filterEntries);
  for (const button of views) {
    button.addEventListener('click', () => {
      catalog.dataset.view = button.dataset.view;
      for (const view of views) view.setAttribute('aria-pressed', view === button);
    });
  }
  document.querySelector('.catalog-tools').hidden = false;
}

const playError = document.querySelector('#play-error');
if (playError?.showModal && window.fetch && window.AbortController) {
  let pending;
  window.addEventListener('pagehide', () => pending?.abort());
  window.addEventListener('hashchange', () => pending?.abort());

  document.addEventListener('click', async event => {
    const link = event.target.closest('a.play');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    pending?.abort();
    const controller = new AbortController();
    pending = controller;
    link.setAttribute('aria-busy', 'true');
    const timer = setTimeout(() => controller.abort('timeout'), 6000);
    try {
      const response = await fetch(link.href, { method: 'HEAD', signal: controller.signal });
      if (!response.ok) throw new Error(response.status);
      window.location.assign(link.href);
    } catch {
      if (controller.signal.aborted && controller.signal.reason !== 'timeout') return;
      playError.querySelector('a').href = link.href;
      playError.showModal();
    } finally {
      clearTimeout(timer);
      link.removeAttribute('aria-busy');
      if (pending === controller) pending = null;
    }
  });
}

document.addEventListener('click', event => {
  for (const menu of document.querySelectorAll('.actions details[open]')) {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  }
});
document.addEventListener('keydown', event => {
  const menu = document.querySelector('.actions details[open]');
  if (event.key === 'Escape' && menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
