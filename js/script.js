/* ============================================================
   Ibrahim Bukola Bilikis — Portfolio
   Vanilla JavaScript — navbar scroll-spy, mobile menu,
   scroll-reveal, smooth scroll, hero parallax.
   ============================================================ */
(function () {
  'use strict';

  var NAV_ITEMS = [
    { id: 'about',      label: 'About' },
    { id: 'journey',    label: 'Journey' },
    { id: 'genres',     label: 'Music' },
    { id: 'credits',    label: 'Credits' },
    { id: 'band',       label: 'Band' },
    { id: 'tour',       label: 'UK Tour' },
    { id: 'education',  label: 'Education' },
    { id: 'contact',    label: 'Contact' }
  ];

  /* ----- Smooth scroll ----- */
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  /* ----- Navbar scrolled + section spy ----- */
  var nav = document.getElementById('nav');
  var navLinks = document.querySelectorAll('[data-nav]');
  var mobileLinks = document.querySelectorAll('[data-nav-mobile]');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    var current = 'about';
    var bestTop = -Infinity;
    for (var i = 0; i < NAV_ITEMS.length; i++) {
      var el = document.getElementById(NAV_ITEMS[i].id);
      if (!el) continue;
      var top = el.getBoundingClientRect().top;
      if (top <= 140 && top > bestTop) {
        bestTop = top;
        current = NAV_ITEMS[i].id;
      }
    }
    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.toggle('active', navLinks[j].getAttribute('data-nav') === current);
    }
    for (var k = 0; k < mobileLinks.length; k++) {
      mobileLinks[k].classList.toggle('active', mobileLinks[k].getAttribute('data-nav-mobile') === current);
    }
  }

  /* ----- Mobile menu ----- */
  var toggle = document.getElementById('nav-toggle');
  var mobileMenu = document.getElementById('nav-mobile');

  function closeMobile() {
    toggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  function toggleMobile() {
    var isOpen = toggle.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
  if (toggle) toggle.addEventListener('click', toggleMobile);

  /* ----- Wire up nav buttons ----- */
  function wireButtons() {
    var brand = document.getElementById('nav-brand');
    if (brand) brand.addEventListener('click', scrollTop);

    document.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () {
        closeMobile();
        scrollToId(this.getAttribute('data-nav'));
      });
    });
    document.querySelectorAll('[data-nav-mobile]').forEach(function (b) {
      b.addEventListener('click', function () {
        closeMobile();
        scrollToId(this.getAttribute('data-nav-mobile'));
      });
    });

    document.querySelectorAll('[data-action]').forEach(function (b) {
      b.addEventListener('click', function () {
        closeMobile();
        scrollToId(this.getAttribute('data-action'));
      });
    });

    document.querySelectorAll('.footer-col li button').forEach(function (b) {
      b.addEventListener('click', function () {
        var target = this.getAttribute('data-go');
        if (target) scrollToId(target);
      });
    });
  }

  /* ----- Scroll reveal ----- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -80px 0px', threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ----- Footer year ----- */
  function updateYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ----- Boot ----- */
  function init() {
    wireButtons();
    initReveal();
    updateYear();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) closeMobile();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMobile();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
