(() => {
  const drawer = document.querySelector('[data-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const openBtn = document.querySelector('[data-drawer-open]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  const drawerLinks = document.querySelectorAll('[data-drawer-link]');

  if (!drawer || !backdrop || !openBtn || !closeBtn) return;

  const header = document.querySelector('header');
  const main = document.querySelector('main');
  let lastFocused = null;

  function setOpen(isOpen) {
    drawer.classList.toggle('is-open', isOpen);
    backdrop.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('drawer-open', isOpen);

    drawer.setAttribute('aria-hidden', String(!isOpen));
    backdrop.setAttribute('aria-hidden', String(!isOpen));
    openBtn.setAttribute('aria-expanded', String(isOpen));
    header?.toggleAttribute('inert', isOpen);
    main?.toggleAttribute('inert', isOpen);

    if (isOpen) {
      lastFocused = document.activeElement;
      closeBtn.focus();
    } else if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });

  // Close drawer automatically when resizing into desktop layout
  const desktopQuery = window.matchMedia('(min-width: 1024px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
})();
