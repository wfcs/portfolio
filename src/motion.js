/* motion.js — design-engineering touches (vanilla, no deps, respects reduced-motion) */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cursor glow on cards (cheap depth cue; works even with reduced motion)
  var cards = document.querySelectorAll('.project-card, .edu-card, .cert-badge, .contact-card');
  cards.forEach(function (c) {
    c.classList.add('glow');
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  if (reduce) return;

  // Magnetic pull on the primary contact action + project links
  document.querySelectorAll('.project-link').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.18 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.3 + 'px)';
    });
    b.addEventListener('pointerleave', function () { b.style.transform = ''; });
  });

  // Choreographed, directional reveals (replaces the uniform fade-up)
  var items = document.querySelectorAll('.reveal');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('visible');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });

  // Stagger children within groups so rows cascade instead of popping together
  [['.timeline', '.timeline-item'], ['.projects-list', '.project-card'],
   ['.edu-grid', '.edu-card'], ['.certs-grid', '.cert-badge'],
   ['.contact-grid', '.contact-card']].forEach(function (pair) {
    document.querySelectorAll(pair[0]).forEach(function (group) {
      group.querySelectorAll(pair[1]).forEach(function (child, i) {
        child.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
      });
    });
  });
})();
