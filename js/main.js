'use strict';

/* ============================================================
   BACKGROUND ANIMATION (CANVAS NODE NETWORK)
   ============================================================ */
(function() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  
  // Respect prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d', { alpha: false });
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  // Theme colors
  const bgColor = '#08090D';
  const nodeColor = 'rgba(34, 211, 238, 0.4)'; // Cyan with low opacity
  const lineColor = 'rgba(59, 130, 246, 0.15)'; // Blue lines

  function init() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    
    // Calculate number of particles based on screen size (performance)
    const particleCount = Math.min(Math.floor((width * height) / 15000), 100);
    
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.baseX = this.x;
      this.baseY = this.y;
      this.size = Math.random() * 2 + 1;
    }

    update() {
      // Basic movement
      this.x += this.vx;
      this.y += this.vy;

      // Bounce off edges
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interaction
      if (mouse.x != null && mouse.y != null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (mouse.radius - distance) / mouse.radius;
          
          this.x -= forceDirectionX * force * 2;
          this.y -= forceDirectionY * force * 2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();
    }
  }

  function connect() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let distance = dx * dx + dy * dy;

        if (distance < 20000) { // Approx 141px distance squared
          ctx.beginPath();
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1 - (distance / 20000);
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connect();
    requestAnimationFrame(animate);
  }

  // Event Listeners
  window.addEventListener('resize', init);
  
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });
  
  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Start
  init();
  animate();
})();

/* ============================================================
   NAVIGATION & MOBILE MENU
   ============================================================ */
(function(){
  const nav = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const mobileM = document.getElementById('mobile-nav');
  const links = document.querySelectorAll('.nav-link, .m-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll(){
    if(nav) nav.classList.toggle('scrolled', window.scrollY > 30);
    
    let cur = '';
    sections.forEach(function(s){
      if (window.scrollY >= s.offsetTop - 150) cur = s.id;
    });
    
    links.forEach(function(l){
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + cur) {
        l.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && mobileM) {
    toggle.addEventListener('click', function(){
      const open = mobileM.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    
    mobileM.querySelectorAll('.m-link').forEach(function(l){
      l.addEventListener('click', function(){
        mobileM.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
})();

/* ============================================================
   SCROLL REVEAL ANIMATIONS
   ============================================================ */
(function(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(function(el){
      el.style.opacity = 1;
      el.style.transform = 'none';
    });
    return;
  }
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach((el) => {
    observer.observe(el);
  });
})();
