'use strict';
/* ============================================================
   MANISH GUPTA — PORTFOLIO 2026
   IntersectionObserver Scroll Animations
   ============================================================ */

(function initScrollAnimations() {
  // Skip if reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right, .stagger')
      .forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -55px 0px',
    threshold: 0.08,
  });

  document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right, .stagger')
    .forEach(function (el) { observer.observe(el); });
})();
