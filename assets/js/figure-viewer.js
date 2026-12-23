(() => {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const links = [...document.querySelectorAll('a[href]')].filter(link =>
    link.querySelector('img') && !link.hasAttribute('download') &&
    link.origin === location.origin && /\.(webp|png|jpe?g|gif|svg|avif)$/i.test(link.pathname)
  );
  if (!links.length) return;

  const viewer = document.createElement('dialog');
  viewer.id = 'figure-viewer';
  viewer.setAttribute('aria-label', 'Enlarged figure');
  viewer.innerHTML = `
    <header>
      <button type="button" class="zoom">Zoom in</button>
      <button type="button" class="close-figure" autofocus>Close ×</button>
    </header>
    <div class="figure-stage"><img alt=""></div>`;
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  const stage = viewer.querySelector('.figure-stage');
  const zoom = viewer.querySelector('.zoom');
  let opener;

  function fit() {
    image.classList.remove('zoomed');
    image.style.removeProperty('width');
    zoom.textContent = 'Zoom in';
    stage.scrollTo(0, 0);
  }

  function toggleZoom(event) {
    if (image.classList.contains('zoomed')) return fit();
    if (!image.naturalWidth) return;
    const rect = image.getBoundingClientRect();
    const x = event.target === image ? (event.clientX - rect.left) / rect.width : .5;
    const y = event.target === image ? (event.clientY - rect.top) / rect.height : .5;
    image.style.width = Math.max(rect.width * 2, image.naturalWidth) + 'px';
    image.classList.add('zoomed');
    zoom.textContent = 'Fit to screen';
    stage.scrollTo(image.width * x - stage.clientWidth / 2,
                   image.height * y - stage.clientHeight / 2);
  }

  viewer.addEventListener('click', event => {
    if (event.target === image || event.target === zoom) toggleZoom(event);
    else viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('figure-open');
    image.removeAttribute('src');
    opener.focus({ preventScroll: true });
  });
  links.forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      fit();
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      viewer.showModal();
      document.documentElement.classList.add('figure-open');
    });
  });
})();
