'use strict';
/* ============================================================
   MANISH GUPTA — PORTFOLIO 2026
   Main JavaScript
   ============================================================ */

/* ============================================================
   0. SCROLL PROGRESS
   ============================================================ */
(function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', function() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  }, { passive: true });
})();

/* ============================================================
   1. CUSTOM CURSOR
   ============================================================ */
(function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  // Only on fine pointer devices
  if (!window.matchMedia('(pointer: fine)').matches) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let rafId;

  function lerp(a, b, t) { return a + (b - a) * t; }

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = 'translate(' + mouseX + 'px,' + mouseY + 'px)';
  });

  function animateRing() {
    ringX = lerp(ringX, mouseX, 0.1);
    ringY = lerp(ringY, mouseY, 0.1);
    ring.style.transform = 'translate(' + ringX + 'px,' + ringY + 'px)';
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state
  const interactives = 'a, button, label, [role="button"], .interactive, .bento-card, .project-featured, .info-block, .m-item';

  document.querySelectorAll(interactives).forEach(function (el) {
    el.addEventListener('mouseenter', function () { ring.classList.add('hovered'); });
    el.addEventListener('mouseleave', function () { ring.classList.remove('hovered'); });
  });

  // Click state
  document.addEventListener('mousedown', function () { ring.classList.add('clicking'); });
  document.addEventListener('mouseup',   function () { ring.classList.remove('clicking'); });

  // Hide when leaving window
  document.addEventListener('mouseleave', function () {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', function () {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
})();


/* ============================================================
   2. HERO MOUSE GLOW
   ============================================================ */
(function initHeroGlow() {
  var hero = document.getElementById('home');
  if (!hero) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  hero.addEventListener('mousemove', function (e) {
    var rect = hero.getBoundingClientRect();
    var x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(2) + '%';
    var y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(2) + '%';
    hero.style.setProperty('--mx', x);
    hero.style.setProperty('--my', y);
  }, { passive: true });

  hero.addEventListener('mouseleave', function () {
    hero.style.setProperty('--mx', '50%');
    hero.style.setProperty('--my', '40%');
  });
})();


/* ============================================================
   3. BENTO CARD GLOW (mouse tracking per card)
   ============================================================ */
(function initBentoGlow() {
  document.querySelectorAll('.bento-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1) + '%';
      var y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1) + '%';
      card.style.setProperty('--cx', x);
      card.style.setProperty('--cy', y);
    }, { passive: true });
  });
})();


/* ============================================================
   4. NAVIGATION — scroll, hamburger, active section
   ============================================================ */
(function initNav() {
  var navbar     = document.getElementById('navbar');
  var toggle     = document.getElementById('nav-toggle');
  var mobileNav  = document.getElementById('mobile-nav');
  var navLinks   = document.querySelectorAll('.nav-link, .m-link');
  var sections   = document.querySelectorAll('section[id]');

  if (!navbar) return;

  /* Scroll class */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    highlightActive();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hamburger */
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('.m-link').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });
  }

  /* Active section highlight */
  function highlightActive() {
    var current = '';
    sections.forEach(function (s) {
      if (window.scrollY >= s.offsetTop - 110) {
        current = s.id;
      }
    });
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + current);
    });
  }
})();


/* ============================================================
   5. TYPING ANIMATION
   ============================================================ */
(function initTyping() {
  var el = document.getElementById('typing-text');
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = 'Python Developer';
    return;
  }

  var words = [
    'Python Developer',
    'AI / ML Learner',
    'IoT Explorer',
    'Problem Solver',
    'CSE Student',
  ];

  var wIdx = 0, cIdx = 0, deleting = false, paused = false;
  var TSPEED = 85, DSPEED = 45, HOLD = 1800, PAUSE = 420;

  function tick() {
    if (paused) return;
    var word = words[wIdx];

    if (!deleting) {
      el.textContent = word.slice(0, cIdx + 1);
      cIdx++;
      if (cIdx === word.length) {
        deleting = true; paused = true;
        setTimeout(function () { paused = false; setTimeout(tick, DSPEED); }, HOLD);
        return;
      }
    } else {
      el.textContent = word.slice(0, cIdx - 1);
      cIdx--;
      if (cIdx === 0) {
        deleting = false;
        wIdx = (wIdx + 1) % words.length;
        paused = true;
        setTimeout(function () { paused = false; setTimeout(tick, TSPEED); }, PAUSE);
        return;
      }
    }
    setTimeout(tick, deleting ? DSPEED : TSPEED);
  }

  setTimeout(tick, 1400);
})();


/* ============================================================
   6. SMOOTH SCROLL
   ============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
})();


/* ============================================================
   7. BACK TO TOP
   ============================================================ */
(function initBackTop() {
  var btn = document.getElementById('back-top');
  if (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
