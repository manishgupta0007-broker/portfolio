'use strict';
/* ============================================================
   MANISH GUPTA - PORTFOLIO 2026 | Main JS
   ============================================================ */

/* -- Navigation -- */
(function(){
  const nav     = document.getElementById('navbar');
  const toggle  = document.getElementById('nav-toggle');
  const mobileM = document.getElementById('mobile-nav');
  const links   = document.querySelectorAll('.nav-link,.m-link');
  const sections= document.querySelectorAll('section[id]');

  function onScroll(){
    if(nav) nav.classList.toggle('scrolled', window.scrollY > 30);
    let cur = '';
    sections.forEach(function(s){
      if (window.scrollY >= s.offsetTop - 110) cur = s.id;
    });
    links.forEach(function(l){
      l.classList.toggle('active', l.getAttribute('href') === '#' + cur);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && mobileM) {
    toggle.addEventListener('click', function(){
      const open = mobileM.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileM.querySelectorAll('.m-link').forEach(function(l){
      l.addEventListener('click', function(){
        mobileM.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
})();

/* -- Smooth scroll -- */
(function(){
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      const id = this.getAttribute('href');
      if (id==='#'){ e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}); return; }
      const t = document.querySelector(id);
      if (t){ e.preventDefault(); window.scrollTo({top: t.getBoundingClientRect().top + window.scrollY - 68, behavior:'smooth'}); }
    });
  });
})();

/* -- Back to top -- */
(function(){
  const b = document.getElementById('back-top');
  if (b) b.addEventListener('click', function(e){ e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}); });
})();
