/* ============================================
   NUOVA VITA – app.js
   Lógica interactiva — módulos independientes
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. CURSOR PERSONALIZADO ───────────────────────────────────
  const initCursor = () => {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;

    document.addEventListener('mousemove', ({ clientX, clientY }) => {
      cursor.style.left = `${clientX}px`;
      cursor.style.top  = `${clientY}px`;
    });

    const hoverTargets = 'a, button, .product-card, .contact-card, .use-item';
    document.querySelectorAll(hoverTargets).forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('big'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
    });
  };

  // ── 2. BARRA DE PROGRESO ──────────────────────────────────────
  const initProgressBar = () => {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;

    const update = () => {
      const scrolled  = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      bar.style.width = `${(scrolled / maxScroll) * 100}%`;
    };

    window.addEventListener('scroll', update, { passive: true });
  };

  // ── 3. NAVBAR: SHRINK + SCROLL ACTIVO ────────────────────────
  const initNavbar = () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
  };

  // ── 4. MENÚ HAMBURGUESA ───────────────────────────────────────
  const initHamburger = () => {
    const hamburger = document.getElementById('nav-hamburger');
    const navLinks  = document.querySelector('.nav-links');
    const navbar    = document.getElementById('navbar');
    if (!hamburger || !navLinks) return;

    const close = () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', close));

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !navbar.contains(e.target)) {
        close();
      }
    });
  };

  // ── 5. BOTÓN VOLVER ARRIBA ────────────────────────────────────
  const initBackTop = () => {
    const btn = document.getElementById('back-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  };

  // ── 6. ANIMACIONES SCROLL REVEAL ─────────────────────────────
  const initReveal = () => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) target.classList.add('visible');
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => {
      observer.observe(el);
    });
  };

  // ── 7. FILTRO DE PRODUCTOS ────────────────────────────────────
  const initProductFilter = () => {
    const tabs  = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.product-card');
    if (!tabs.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;

        cards.forEach(card => {
          const matches = filter === 'all' || card.dataset.category === filter;

          if (matches) {
            card.classList.remove('hidden');
            card.classList.remove('visible');
            requestAnimationFrame(() => {
              setTimeout(() => card.classList.add('visible'), 50);
            });
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  };

  // ── 8. MODAL DE PRODUCTO ──────────────────────────────────────
  const initModal = () => {
    const overlay    = document.getElementById('modal-overlay');
    const btnClose   = document.getElementById('modal-close');
    const elIcon     = document.getElementById('modal-icon');
    const elTitle    = document.getElementById('modal-title');
    const elDesc     = document.getElementById('modal-desc');
    const elTags     = document.getElementById('modal-tags');
    const cards      = document.querySelectorAll('.product-card');
    if (!overlay) return;

    const open = () => {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      btnClose.focus();
    };

    const close = () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    cards.forEach(card => {
      card.addEventListener('click', () => {
        const idx  = parseInt(card.dataset.idx, 10);
        const data = DB.products[idx];
        if (!data) return;

        // Ícono SVG desde la librería, con fallback al texto plano
        elIcon.innerHTML  = Icons.get(data.icon) || `<span>${data.icon}</span>`;
        elTitle.textContent = data.name;
        elDesc.innerHTML    = `${data.desc}<br><br><strong>Vida útil:</strong> ${data.shelf}`;
        elTags.innerHTML    = data.tags.map(t => `<span class="tag">${t}</span>`).join('');

        open();
      });
    });

    btnClose.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  };

  // ── 9. SMOOTH SCROLL PARA ANCHORS ────────────────────────────
  const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  };

  // ── 10. PARALLAX HERO ─────────────────────────────────────────
  const initHeroParallax = () => {
    const heroVisual = document.querySelector('.hero-visual');
    if (!heroVisual) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const offset = window.scrollY * 0.1;
          heroVisual.style.transform = `translateY(calc(-50% + ${offset}px))`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  };

  // ── 11. CONTADOR ANIMADO (AÑO FUNDACIÓN) ──────────────────────
  const initCounter = () => {
    const statEl = document.querySelector('.historia-stat strong');
    if (!statEl) return;

    const target  = parseInt(statEl.textContent, 10);
    let   started = false;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animateCounter = (el, from, to, duration) => {
      const startTime = performance.now();
      const range = to - from;

      const step = (timestamp) => {
        const elapsed  = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        el.textContent = Math.round(from + range * easeOutCubic(progress));
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting }) => {
        if (isIntersecting && !started) {
          started = true;
          animateCounter(statEl, 2010, target, 1200);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(statEl);
  };

  // ── INICIALIZAR TODOS LOS MÓDULOS ─────────────────────────────
  initCursor();
  initProgressBar();
  initNavbar();
  initHamburger();
  initBackTop();
  initReveal();
  initProductFilter();
  initModal();
  initSmoothScroll();
  initHeroParallax();
  initCounter();

  console.log('Nuova Vita — App iniciada correctamente');

});
