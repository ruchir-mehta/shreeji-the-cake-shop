(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // 1. Hero video reduced-motion respect
  const heroVideo = document.getElementById('hero-video');
  function syncVideoMotion() {
    if (!heroVideo) return;
    if (prefersReducedMotion.matches) {
      heroVideo.pause();
    } else {
      heroVideo.play().catch(() => {});
    }
  }
  syncVideoMotion();
  prefersReducedMotion.addEventListener('change', syncVideoMotion);

  // 2. Smooth transform-based multi-depth scroll parallax
  const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
  let rafId = null;

  function updateParallax() {
    rafId = null;
    if (prefersReducedMotion.matches) {
      parallaxNodes.forEach((el) => {
        el.style.transform = '';
      });
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Scale amplitude gently on narrow viewports to avoid clipping while keeping depth
    const mobileScale = vw < 768 ? 0.45 : 1;

    for (const el of parallaxNodes) {
      const speed = parseFloat(el.dataset.parallax || '0');
      const scope = el.dataset.parallaxScope || 'viewport';
      let offsetY = 0;

      if (scope === 'hero') {
        const scrollY = Math.min(window.scrollY, vh * 1.2);
        offsetY = scrollY * speed * mobileScale;
      } else {
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        offsetY = centerOffset * speed * mobileScale;
      }

      // Clamp offset to keep edges flush
      offsetY = Math.max(-72, Math.min(72, offsetY));
      el.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
    }
  }

  function scheduleParallax() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(updateParallax);
    }
  }

  window.addEventListener('scroll', scheduleParallax, { passive: true });
  window.addEventListener('resize', scheduleParallax, { passive: true });
  prefersReducedMotion.addEventListener('change', scheduleParallax);
  updateParallax();

  // 3. Accessible Menu Tabs
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(nextTab) {
    const targetId = nextTab.getAttribute('aria-controls');
    tabs.forEach((tab) => {
      const isSelected = tab === nextTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (index - 1 + tabs.length) % tabs.length;
      if (nextIdx !== null) {
        e.preventDefault();
        tabs[nextIdx].focus();
        activateTab(tabs[nextIdx]);
      }
    });
  });

  // 4. Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('is-open', !expanded);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
      });
    });
  }

  // 5. Intersection Observer Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '120px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
