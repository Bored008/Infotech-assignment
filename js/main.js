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

  // Subtle GPU-composited animations using GSAP + ScrollTrigger
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
    const { gsap, ScrollTrigger } = window;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    // Hero entrance stagger (uses gsap.from so content stays visible if CDN fails)
    const heroTl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.6 } });
    heroTl
      .from('.hero__title', { y: 20, opacity: 0 })
      .from('.hero__lead', { y: 16, opacity: 0 }, '-=0.35')
      .from('.checklist__item', { y: 12, opacity: 0, stagger: 0.08, duration: 0.45 }, '-=0.3')
      .from('.hero__actions', { y: 12, opacity: 0, duration: 0.45 }, '-=0.25')
      .from('.hero__img', { scale: 0.96, opacity: 0, duration: 0.7 }, '-=0.65')
      .from('.stat-badge', { y: 14, opacity: 0, stagger: 0.12, duration: 0.5 }, '-=0.4');

    // Subtle continuous float on hero stat badges
    gsap.to('.stat-badge--trusted', {
      y: -6,
      duration: 2.8,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      delay: 1.0,
    });
    gsap.to('.stat-badge--rating', {
      y: -5,
      duration: 3.2,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      delay: 1.3,
    });

    // Scroll-triggered reveal for "Why Compliance Matters"
    if (ScrollTrigger) {
      gsap.from('.compliance__header', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.compliance', start: 'top 80%', once: true },
      });

      gsap.from('.compliance__media', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.compliance__body', start: 'top 82%', once: true },
      });

      gsap.from('.feature-card', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.compliance__cards', start: 'top 82%', once: true },
      });

      gsap.to('.compliance__decor-arrow', {
        y: 6,
        duration: 2.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }
  }
})();
