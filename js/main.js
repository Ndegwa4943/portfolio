/* ============================================================
   FAITH NDEGWA PORTFOLIO — main.js
   Handles: navigation scroll state, mobile menu, scroll
   animations (IntersectionObserver), contact form UX.
   ============================================================ */

(function () {
  'use strict';

  /* ===========================
     HELPERS
  =========================== */
  function qs(selector, ctx) { return (ctx || document).querySelector(selector); }
  function qsa(selector, ctx) { return Array.from((ctx || document).querySelectorAll(selector)); }

  /* ===========================
     NAV — scroll state + mobile
  =========================== */
  const nav     = qs('#nav');
  const burger  = qs('#nav-burger');
  const navMenu = qs('#nav-menu');

  // Scroll-based class
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile hamburger toggle
  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('is-open');
      navMenu.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on any nav link click
    qsa('.nav__link', navMenu).forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('is-open');
        navMenu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        burger.classList.remove('is-open');
        navMenu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Mark active nav link based on current page
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  qsa('.nav__link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href === currentFile || (!currentFile && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ===========================
     SCROLL ANIMATIONS
     IntersectionObserver — no libraries needed.
  =========================== */
  const animatedEls = qsa('.fade-up, .fade-in');

  if (animatedEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    animatedEls.forEach(el => io.observe(el));
  } else {
    // Fallback: show everything immediately
    animatedEls.forEach(el => el.classList.add('in-view'));
  }

  /* ===========================
     CONTACT FORM
  =========================== */
  const form = qs('#contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const btn = qs('#submit-btn', form);
      if (!btn) return;

      const originalText = btn.textContent;
      btn.textContent = 'Sent ✓';
      btn.style.background = 'var(--color-green)';
      btn.style.borderColor = 'var(--color-green)';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
        form.reset();
      }, 3500);
    });
  }

  /* ===========================
     SMOOTH ANCHOR SCROLL
     (for same-page # links if added later)
  =========================== */
  qsa('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = qs(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

})();
