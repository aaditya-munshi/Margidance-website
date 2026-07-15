/* =============================================================
   MARGI DANCE ACADEMY · script.js
   Motion layer on GSAP + ScrollTrigger + Lenis (via CDN).
   Vocabulary: masked line reveal (hero), staggered fades,
   count-up stats, a pointer-tracked stage spotlight, directional
   section reveals. Degrades with no JS; respects reduced-motion.
   ============================================================= */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme (defaults to warm light) ---------- */
  var toggle = document.getElementById('theme-toggle');
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  root.setAttribute('data-theme', stored || 'light');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById('menu-toggle');
  var links = document.querySelector('.nav__links');
  if (menuBtn && links) {
    menuBtn.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- Nav condense on scroll ---------- */
  var nav = document.querySelector('.nav');
  function onScrollNav() { if (nav) { nav.classList.toggle('is-scrolled', window.scrollY > 24); } }
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  var hasGSAP = typeof window.gsap !== 'undefined';
  var hasLenis = typeof window.Lenis !== 'undefined';

  /* =========================================================
     No GSAP or reduced motion → show everything, wire the
     lightweight bits (count-up snaps to final), and stop.
     ========================================================= */
  if (!hasGSAP || reduceMotion) {
    document.querySelectorAll('[data-reveal], [data-hero]').forEach(function (el) {
      el.style.opacity = '1'; el.style.transform = 'none';
    });
    document.querySelectorAll('.hero__title .line > span').forEach(function (el) {
      el.style.transform = 'none';
    });
    var heroTitleStatic = document.querySelector('.hero__title');
    if (heroTitleStatic) { heroTitleStatic.style.opacity = '1'; }
    initNavSpy();
    return;
  }

  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  /* ---------- Lenis smooth scroll ---------- */
  if (hasLenis) {
    var lenis = new window.Lenis({
      duration: 1.1,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });
    lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length > 1) {
          var target = document.querySelector(id);
          if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -72 }); }
        } else if (id === '#top') { e.preventDefault(); lenis.scrollTo(0); }
      });
    });
  }

  /* ---------- Hero entrance: masked line reveal + stagger ---------- */
  var heroLines = gsap.utils.toArray('.hero__title .line > span');
  var heroBits = gsap.utils.toArray('[data-hero]');
  gsap.set(heroLines, { yPercent: 110 }); // GSAP owns the value (no CSS transform to stack onto)
  gsap.set('.hero__title', { opacity: 1 }); // reveal the container; lines are masked below
  var heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  heroTl
    .to(heroLines, { yPercent: 0, duration: 1.0, stagger: 0.11 }, 0.15)
    .to(heroBits, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, 0.5);

  /* ---------- Pointer-tracked stage spotlight (fine pointers only) ---------- */
  var spot = document.querySelector('.hero__spot');
  var heroEl = document.querySelector('.hero');
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (spot && heroEl && finePointer) {
    heroEl.addEventListener('mousemove', function (e) {
      var r = heroEl.getBoundingClientRect();
      var mx = ((e.clientX - r.left) / r.width) * 100;
      var my = ((e.clientY - r.top) / r.height) * 100;
      gsap.to(spot, { '--mx': mx + '%', '--my': my + '%', duration: 0.6, ease: 'power2.out' });
    });
  }

  /* ---------- Directional section reveals ---------- */
  gsap.utils.toArray('[data-reveal]').forEach(function (el) {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 86%', once: true }
    });
  });

  /* ---------- Count-up stats ---------- */
  gsap.utils.toArray('[data-count]').forEach(function (el) {
    var end = parseFloat(el.getAttribute('data-count')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var obj = { v: 0 };
    window.ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: function () {
        gsap.to(obj, {
          v: end, duration: 1.4, ease: 'power2.out',
          onUpdate: function () { el.textContent = Math.round(obj.v) + suffix; }
        });
      }
    });
  });

  /* ---------- Nav active-section spy ---------- */
  initNavSpy();

  function initNavSpy() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
    if (!navLinks.length || !('IntersectionObserver' in window)) { return; }
    var map = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute('href');
      if (id && id.charAt(0) === '#' && id.length > 1) {
        var sec = document.querySelector(id);
        if (sec) { map[id] = a; }
      }
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove('is-active'); });
          var active = map['#' + entry.target.id];
          if (active) { active.classList.add('is-active'); }
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    Object.keys(map).forEach(function (id) {
      var sec = document.querySelector(id);
      if (sec) { spy.observe(sec); }
    });
  }
})();
