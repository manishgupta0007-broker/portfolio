'use strict';
(function(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('.fade-up,.fade-in,.fade-left,.fade-right,.stagger')
      .forEach(function(el){ el.classList.add('visible'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  },{ root:null, rootMargin:'0px 0px -55px 0px', threshold:0.08 });

  document.querySelectorAll('.fade-up,.fade-in,.fade-left,.fade-right,.stagger')
    .forEach(function(el){ obs.observe(el); });
})();
