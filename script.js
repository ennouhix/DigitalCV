/* =========================================================
   YASSIR ENNOUHI — PORTFOLIO
   script.js — Vanilla JS, no dependencies
   ========================================================= */

'use strict';

/* ===== NAVBAR: scroll effect + active link ===== */
(function initNavbar() {
  const navbar  = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    /* Scrolled class */
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    /* Active nav-link */
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 90;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === '#' + current
      );
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();

/* ===== MOBILE MENU ===== */
(function initMobileMenu() {
  const toggle  = document.getElementById('navToggle');
  const menu    = document.getElementById('navMenu');
  const navLinks = menu.querySelectorAll('.nav-link, .nav-cta');

  function closeMenu() {
    menu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.forEach(link => link.addEventListener('click', closeMenu));

  /* Close on outside click */
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
  });
})();

/* ===== SMOOTH SCROLL for anchor links ===== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ===== INTERSECTION OBSERVER: fade-up animations ===== */
(function initFadeObserver() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
})();

/* ===== SKILL BARS: animate widths on scroll ===== */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-bar__fill');
  if (!fills.length) return;

  if (!('IntersectionObserver' in window)) {
    fills.forEach(fill => { fill.style.width = fill.dataset.w + '%'; });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.w + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => observer.observe(fill));
})();

/* ===== LANGUAGE BARS: animate on scroll ===== */
(function initLangBars() {
  const items = document.querySelectorAll('.lang-item');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(item => item.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  items.forEach(item => observer.observe(item));
})();

/* ===== ANIMATED COUNTERS ===== */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const startTime = performance.now();

    function ease(t) {
      /* easeOutExpo */
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.round(ease(progress) * target);
      el.textContent = value.toLocaleString('fr-FR') + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  if (!('IntersectionObserver' in window)) {
    counters.forEach(el => animateCounter(el));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ===== TYPEWRITER HERO ===== */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const words = [
    'SI & Chef de Projet',
    'ERP & Odoo',
    'SIRH & RH Digitale',
    'Business Intelligence',
    'Full Stack Java',
  ];

  let wordIndex  = 0;
  let charIndex  = 0;
  let deleting   = false;
  let pausing    = false;

  const PAUSE_AFTER_WORD  = 2000;
  const PAUSE_AFTER_DEL   = 500;
  const TYPE_SPEED        = 70;
  const DELETE_SPEED      = 40;

  function tick() {
    const word = words[wordIndex];

    if (pausing) return; // wait handled by timeout

    if (!deleting) {
      /* Typing */
      charIndex++;
      el.textContent = word.slice(0, charIndex);

      if (charIndex === word.length) {
        /* Pause at end of word */
        pausing = true;
        setTimeout(() => {
          pausing = false;
          deleting = true;
          scheduleNext();
        }, PAUSE_AFTER_WORD);
        return;
      }
    } else {
      /* Deleting */
      charIndex--;
      el.textContent = word.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        pausing = true;
        setTimeout(() => {
          pausing = false;
          scheduleNext();
        }, PAUSE_AFTER_DEL);
        return;
      }
    }

    scheduleNext();
  }

  function scheduleNext() {
    const speed = deleting ? DELETE_SPEED : TYPE_SPEED;
    setTimeout(tick, speed);
  }

  /* Start after a short delay so hero animates in first */
  setTimeout(scheduleNext, 900);
})();

/* ===== CONTACT FORM — EmailJS ===== */
(function initContactForm() {

  /* ---- EmailJS credentials ---- */
  const EMAILJS_PUBLIC_KEY = 'l-p4i3LUPydoBpsj5';
  const EMAILJS_SERVICE_ID = 'service_lchi9cy';
  const EMAILJS_TEMPLATE_ID= 'template_kpw9fyk';

  /* ---- DOM refs ---- */
  const form         = document.getElementById('contactForm');
  if (!form) return;

  const nameInput    = document.getElementById('contact-name');
  const emailInput   = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const msgInput     = document.getElementById('contact-message');
  const submitBtn    = document.getElementById('submitBtn');
  const successBox   = document.getElementById('formSuccess');

  /* ---- Validation rules ---- */
  const fields = [
    {
      input: nameInput,
      errorId: 'name-error',
      validate: v => v.trim().length >= 2
        ? '' : 'Veuillez saisir votre nom (minimum 2 caractères).'
    },
    {
      input: emailInput,
      errorId: 'email-error',
      validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
        ? '' : 'Adresse email invalide.'
    },
    {
      input: subjectInput,
      errorId: 'subject-error',
      validate: v => v.trim().length >= 3
        ? '' : 'Veuillez saisir un sujet.'
    },
    {
      input: msgInput,
      errorId: 'message-error',
      validate: v => v.trim().length >= 10
        ? '' : 'Le message doit contenir au moins 10 caractères.'
    },
  ];

  /* ---- Helpers ---- */
  function showError(input, errorId, message) {
    const el = document.getElementById(errorId);
    if (el) el.textContent = message;
    input.classList.toggle('error', !!message);
  }

  function validateField(field) {
    const error = field.validate(field.input.value);
    showError(field.input, field.errorId, error);
    return !error;
  }

  const SPINNER_SVG = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
      <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
      <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
    </svg> Envoi en cours…`;

  const DEFAULT_BTN = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg> Envoyer le message`;

  /* ---- Live validation on blur / input ---- */
  fields.forEach(field => {
    field.input.addEventListener('blur', () => validateField(field));
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('error')) validateField(field);
    });
  });

  /* ---- Load EmailJS SDK dynamically ---- */
  function loadEmailJS() {
    return new Promise((resolve, reject) => {
      if (window.emailjs) { resolve(); return; }
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
      script.onload = () => {
        window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        resolve();
      };
      script.onerror = () => reject(new Error('EmailJS SDK non chargé.'));
      document.head.appendChild(script);
    });
  }

  /* ---- Submit handler ---- */
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const allValid = fields.map(f => validateField(f)).every(Boolean);
    if (!allValid) return;

    /* UI: loading state */
    submitBtn.disabled = true;
    submitBtn.innerHTML = SPINNER_SVG;
    successBox.classList.remove('show');
    successBox.style.background = '';
    successBox.style.color = '';
    successBox.style.borderColor = '';

    try {
      /* Load SDK if not yet present */
      await loadEmailJS();

      /* Template parameters — must match the variable names in your EmailJS template */
      const templateParams = {
        from_name:  nameInput.value.trim(),
        from_email: emailInput.value.trim(),
        subject:    subjectInput.value.trim(),
        message:    msgInput.value.trim(),
        reply_to:   emailInput.value.trim(),
      };

      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      /* ✅ Success */
      form.reset();
      successBox.textContent = '✅ Message envoyé avec succès ! Je vous répondrai dans les 24h.';
      successBox.style.background    = 'rgba(16,185,129,.1)';
      successBox.style.color         = '#10B981';
      successBox.style.borderColor   = 'rgba(16,185,129,.25)';
      successBox.classList.add('show');
      setTimeout(() => successBox.classList.remove('show'), 6000);

    } catch (err) {
      console.error('EmailJS error:', err);

      /* ❌ Error */
      successBox.textContent = '❌ Échec de l\'envoi. Veuillez réessayer ou écrire directement à ennouhiyassir@gmail.com';
      successBox.style.background  = 'rgba(239,68,68,.08)';
      successBox.style.color       = '#f87171';
      successBox.style.borderColor = 'rgba(239,68,68,.2)';
      successBox.classList.add('show');
      setTimeout(() => successBox.classList.remove('show'), 8000);
    } finally {
      /* Restore button */
      submitBtn.disabled = false;
      submitBtn.innerHTML = DEFAULT_BTN;
    }
  });

})();

/* ===== SPIN KEYFRAME (injected once for submit button) ===== */
(function injectSpinStyle() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin { to { transform: rotate(360deg); } }
    .spin { animation: spin .9s linear infinite; }
  `;
  document.head.appendChild(style);
})();

/* ===== CARD TILT (subtle 3-D hover on project/service cards) ===== */
(function initTilt() {
  /* Skip on touch devices */
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cards = document.querySelectorAll('.project-card, .service-card, .cert-card, .edu-card');

  cards.forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.style.willChange     = 'transform';

    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const rotX   = -dy * 5;
      const rotY   =  dx * 5;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 400ms cubic-bezier(.4,0,.2,1)';
      card.style.transform  = '';
      setTimeout(() => { card.style.transition = ''; }, 400);
    });
  });
})();

/* ===== TIMELINE ITEMS: stagger fade in ===== */
(function initTimelineStagger() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(item => item.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

  items.forEach(item => observer.observe(item));
})();

/* ===== HERO SCROLL INDICATOR: hide on scroll ===== */
(function initScrollIndicator() {
  const indicator = document.querySelector('.hero-scroll');
  if (!indicator) return;
  window.addEventListener('scroll', () => {
    indicator.style.opacity = window.scrollY > 80 ? '0' : '1';
  }, { passive: true });
})();

/* ===== ACTIVE SECTION HIGHLIGHT via CSS custom property ===== */
(function initSectionHighlight() {
  /* Subtle bg shift when dark sections enter viewport */
  if (!('IntersectionObserver' in window)) return;

  document.querySelectorAll('.section--dark, .section--accent').forEach(section => {
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('dark-section-active', entry.isIntersecting);
    }, { threshold: 0.4 });
    observer.observe(section);
  });
})();

/* ===== BACK TO TOP: smooth + visibility ===== */
(function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 400 ? '1' : '0.3';
  }, { passive: true });
})();

/* ===== LAZY IMAGES (future-proof for when real images are added) ===== */
(function initLazyImages() {
  if (!('IntersectionObserver' in window)) return;

  const imgs = document.querySelectorAll('img[data-src]');
  if (!imgs.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '200px 0px' });

  imgs.forEach(img => observer.observe(img));
})();

/* ===== KEYBOARD NAVIGATION: focus ring only for keyboard users ===== */
(function initFocusMode() {
  document.addEventListener('mousedown', () => document.body.classList.remove('keyboard-nav'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Tab') document.body.classList.add('keyboard-nav');
  });

  const style = document.createElement('style');
  style.textContent = `
    body:not(.keyboard-nav) *:focus { outline: none; }
    body.keyboard-nav *:focus {
      outline: 2px solid #3B82F6;
      outline-offset: 3px;
      border-radius: 4px;
    }
  `;
  document.head.appendChild(style);
})();

/* ===== CONSOLE EASTER EGG ===== */
(function consoleEgg() {
  const style = [
    'color: #3B82F6',
    'font-size: 14px',
    'font-weight: bold',
    'padding: 4px 0',
  ].join(';');
  console.log('%c🚀 Yassir Ennouhi — Portfolio v1.0', style);
  console.log('%cIngénieur SI · ERP · SIRH · BI · Chef de projet', 'color: #94A3B8; font-size: 12px;');
  console.log('%cennouhiyassir@gmail.com', 'color: #60A5FA; font-size: 12px;');
})();