'use strict';
/* ============================================================
   MANISH GUPTA — PORTFOLIO 2026  |  Main JS
   ============================================================ */

/* -- Scroll progress -- */
(function(){
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', function(){
    const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    bar.style.width = ((window.scrollY / h) * 100) + '%';
  }, { passive: true });
})();

/* -- Custom cursor -- */
(function(){
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  function lerp(a, b, t){ return a + (b - a) * t; }

  document.addEventListener('mousemove', function(e){
    mx = e.clientX; my = e.clientY;
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
  });
  (function loop(){
    rx = lerp(rx, mx, 0.10);
    ry = lerp(ry, my, 0.10);
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a,button,[role="button"],.info-item,.project-card,.chip,.m-tag').forEach(function(el){
    el.addEventListener('mouseenter', function(){ ring.classList.add('hovered'); });
    el.addEventListener('mouseleave', function(){ ring.classList.remove('hovered'); });
  });
  document.addEventListener('mousedown', function(){ ring.classList.add('clicking'); });
  document.addEventListener('mouseup',   function(){ ring.classList.remove('clicking'); });
  document.addEventListener('mouseleave',function(){ dot.style.opacity='0'; ring.style.opacity='0'; });
  document.addEventListener('mouseenter',function(){ dot.style.opacity='1'; ring.style.opacity='1'; });
})();

/* -- Hero mouse glow -- */
(function(){
  const hero = document.getElementById('home');
  if (!hero) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;
  hero.addEventListener('mousemove', function(e){
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100).toFixed(1) + '%');
    hero.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%');
  }, { passive: true });
})();

/* -- Navigation -- */
(function(){
  const nav     = document.getElementById('navbar');
  const toggle  = document.getElementById('nav-toggle');
  const mobileM = document.getElementById('mobile-nav');
  const links   = document.querySelectorAll('.nav-link,.m-link');
  const sections= document.querySelectorAll('section[id]');

  function onScroll(){
    nav.classList.toggle('scrolled', window.scrollY > 30);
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
        toggle.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });
  }
})();

/* -- Typing animation -- */
(function(){
  const el = document.getElementById('typing-text');
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    el.textContent = 'Python Developer'; return;
  }
  const words = ['Python Developer','AI / ML Learner','IoT Explorer','Problem Solver','CSE Student'];
  let wi=0, ci=0, del=false, paused=false;
  const TS=85, DS=48, HOLD=1900, PAUSE=420;
  function tick(){
    if (paused) return;
    const w = words[wi];
    if (!del){
      el.textContent = w.slice(0, ci+1); ci++;
      if (ci===w.length){ del=true; paused=true; setTimeout(function(){ paused=false; setTimeout(tick,DS); },HOLD); return; }
    } else {
      el.textContent = w.slice(0, ci-1); ci--;
      if (ci===0){ del=false; wi=(wi+1)%words.length; paused=true; setTimeout(function(){ paused=false; setTimeout(tick,TS); },PAUSE); return; }
    }
    setTimeout(tick, del ? DS : TS);
  }
  setTimeout(tick, 1400);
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
