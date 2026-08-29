'use strict';
/* ============================================================
   MANISH GUPTA — PORTFOLIO 2026  |  Main JS
   ============================================================ */

/* -- Particle canvas (hero background) -- */
(function(){
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize(){
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const COLORS = ['rgba(96,165,250,', 'rgba(167,139,250,', 'rgba(244,114,182,', 'rgba(34,211,238,'];
  const COUNT  = 28;
  const particles = [];

  function Particle(){
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.5) * 0.35;
    this.r  = Math.random() * 1.5 + 0.5;
    this.a  = Math.random() * 0.55 + 0.2;
    this.col= COLORS[Math.floor(Math.random() * COLORS.length)];
  }
  Particle.prototype.update = function(){
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0) this.x = W;
    if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H;
    if (this.y > H) this.y = 0;
  };
  Particle.prototype.draw = function(){
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.col + this.a + ')';
    ctx.fill();
  };

  for (var i = 0; i < COUNT; i++) particles.push(new Particle());

  function connect(){
    for (var a = 0; a < particles.length; a++){
      for (var b = a + 1; b < particles.length; b++){
        var dx = particles[a].x - particles[b].x;
        var dy = particles[a].y - particles[b].y;
        var dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 160){
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(96,165,250,' + (0.12 * (1 - dist / 160)) + ')';
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function loop(){
    ctx.clearRect(0, 0, W, H);
    particles.forEach(function(p){ p.update(); p.draw(); });
    connect();
    requestAnimationFrame(loop);
  }
  loop();
})();

/* -- Scroll progress -- */
(function(){
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', function(){
    const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    bar.style.width = ((window.scrollY / h) * 100) + '%';
  }, { passive: true });
})();

/* -- Custom cursor & Interactive Hovering -- */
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
    rx = lerp(rx, mx, 0.12);
    ry = lerp(ry, my, 0.12);
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    requestAnimationFrame(loop);
  })();

  const interactives = 'a,button,[role="button"],.nav-link,.m-link,.project-card,.project-secondary,.chip,.m-tag,.info-item';
  document.querySelectorAll(interactives).forEach(function(el){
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
        toggle.setAttribute('aria-expanded', 'false');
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
    el.textContent = 'B.Tech CSE Student'; return;
  }
  const words = ['B.Tech CSE Student', 'Software Developer', 'AI / ML Enthusiast', 'Web Developer', 'IoT Explorer'];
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
