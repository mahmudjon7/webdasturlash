/* =====================================================================
   ISH TOP — motion layer (IntersectionObserver + GSAP / ScrollTrigger)
   ---------------------------------------------------------------------
   Every block is isolated in safe(): one failing effect never blocks
   the others, and content is never left hidden (see the gate in <head>).
   ===================================================================== */
(function () {
  'use strict';

  window.__ishtopMotion = true; // tells the <head> safety timer that motion started

  var root = document.documentElement;
  var ISHTOP = window.ISHTOP = window.ISHTOP || {};
  var motionOK = root.classList.contains('motion-ok');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var gsap = window.gsap;
  var ST = window.ScrollTrigger;
  var Flip = window.Flip;
  var hasGsap = !!(gsap && ST);

  function safe(name, fn) {
    try { fn(); } catch (err) { if (window.console) { console.warn('[ISH TOP motion] ' + name + ':', err); } }
  }
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  if (hasGsap) {
    gsap.registerPlugin(ST);
    if (Flip) { gsap.registerPlugin(Flip); }
    ISHTOP.refresh = function () { ST.refresh(); };
  }

  /* ---------- 1. Split headings into words (text reveal) ---------- */
  safe('split', function () {
    if (!motionOK) { return; }
    $$('[data-split]').forEach(function (el) {
      var i = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
          if (child.nodeType === 3) {
            var parts = child.textContent.split(/(\s+)/);
            var frag = document.createDocumentFragment();
            parts.forEach(function (part) {
              if (!part) { return; }
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
              var outer = document.createElement('span');
              outer.className = 'sw';
              var inner = document.createElement('span');
              inner.className = 'swi';
              inner.style.setProperty('--wi', i++);
              inner.textContent = part;
              outer.appendChild(inner);
              frag.appendChild(outer);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1) {
            walk(child);
          }
        });
      })(el);
    });
  });

  /* ---------- 2. Hero intro (CSS transitions triggered by a class) ---------- */
  safe('hero-intro', function () {
    var start = function () { requestAnimationFrame(function () { root.classList.add('is-loaded'); }); };
    if (document.fonts && document.fonts.ready) {
      var done = false;
      document.fonts.ready.then(function () { if (!done) { done = true; start(); } });
      setTimeout(function () { if (!done) { done = true; start(); } }, 700); // don't wait long for fonts
    } else { start(); }
  });

  /* ---------- 3. Scroll reveals (IntersectionObserver) ---------- */
  safe('reveal', function () {
    var targets = $$('[data-reveal], [data-split]');
    if (!motionOK || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; });
      batch.forEach(function (entry, i) {
        var el = entry.target;
        if (!el.style.getPropertyValue('--d')) { el.style.setProperty('--d', (i * 0.08) + 's'); }
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });

    // Staggered job card entrance
    var cardIO = new IntersectionObserver(function (entries) {
      entries.filter(function (e) { return e.isIntersecting; }).forEach(function (entry, i) {
        var el = entry.target;
        el.style.setProperty('--d', (i * 0.07) + 's');
        el.classList.add('is-entered');
        el.classList.remove('is-entering');
        cardIO.unobserve(el);
        setTimeout(function () { el.classList.remove('is-entered'); el.style.removeProperty('--d'); }, 1200 + i * 70);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    $$('#jobsGrid .job.is-entering').forEach(function (el) { cardIO.observe(el); });
  });

  /* ---------- 4. Animated counters + ring ---------- */
  safe('counters', function () {
    var counters = $$('.js-count');
    var ring = document.getElementById('ringBar');
    var C = 326.7;
    function finish() {
      counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
      if (ring) { ring.style.strokeDashoffset = C * (1 - 0.98); }
    }
    if (!motionOK || !('IntersectionObserver' in window)) { finish(); return; }
    var easeOut = function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var el = entry.target;
        io.unobserve(el);
        var target = +el.getAttribute('data-count');
        var t0 = performance.now(), dur = 1900;
        (function tick(now) {
          var p = Math.min(1, (now - t0) / dur);
          el.textContent = Math.round(target * easeOut(p));
          if (p < 1) { requestAnimationFrame(tick); }
        })(t0);
        if (ring && el.closest('.stat--ring')) {
          ring.style.transition = 'stroke-dashoffset 2s cubic-bezier(.16,1,.3,1)';
          ring.style.strokeDashoffset = C * (1 - 0.98);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { io.observe(el); });
  });

  /* ---------- 5. Timeline steps (fallback without GSAP) ---------- */
  var steps = $$('.step');
  var howBig = document.getElementById('howBig');
  function activateStep(step, on) {
    step.classList.toggle('is-active', on);
    var active = steps.filter(function (s) { return s.classList.contains('is-active'); });
    if (howBig) { howBig.textContent = active.length ? active[active.length - 1].getAttribute('data-step') : '01'; }
  }
  if (!hasGsap || !motionOK) {
    steps.forEach(function (s) { s.classList.add('is-active'); });
  }

  /* ---------- 6. Flip filtering for job cards ---------- */
  if (hasGsap && Flip && motionOK) {
    ISHTOP.flip = function (elements, mutate) {
      var state = Flip.getState(elements, { props: 'opacity' });
      mutate();
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.inOut',
        absolute: true,
        stagger: 0.025,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: 0.94, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.04, clearProps: 'transform,opacity' }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3, ease: 'power2.in' }); },
        onComplete: function () { gsap.set(elements, { clearProps: 'transform,opacity' }); ST.refresh(); }
      });
    };
  }

  if (!hasGsap || !motionOK) { return; }

  /* =================================================================
     GSAP + SCROLLTRIGGER EFFECTS
     ================================================================= */

  /* Parallax backgrounds: [data-speed] */
  safe('parallax', function () {
    $$('[data-speed]').forEach(function (el) {
      var speed = parseFloat(el.getAttribute('data-speed')) || 0.2;
      var section = el.closest('section') || el.parentElement;
      gsap.fromTo(el, { y: 0 }, {
        y: function () { return section.offsetHeight * speed; },
        ease: 'none',
        scrollTrigger: { trigger: section, start: section.classList.contains('hero') ? 'top top' : 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
      });
    });
  });

  /* Hero: headline lines drift apart, briefcase sinks & shrinks on scroll */
  safe('hero-scroll', function () {
    var hero = document.querySelector('.hero');
    var tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 } });
    tl.to('.hero__title .line:first-child', { xPercent: -6, ease: 'none' }, 0)
      .to('.hero__title .line--2', { xPercent: 5, ease: 'none' }, 0)
      .to('#caseWrap', { y: 140, scale: 0.82, ease: 'none' }, 0)
      .to('.hero .orbit', { opacity: 0, ease: 'none' }, 0);
  });

  /* Hero: briefcase pointer tilt, idle float, chip parallax */
  safe('hero-pointer', function () {
    var stage = document.getElementById('heroStage');
    var caseEl = document.getElementById('case3d');
    if (!stage || !caseEl) { return; }
    var baseX = -16, baseY = -28;
    gsap.set(caseEl, { rotationX: baseX, rotationY: baseY });
    gsap.to(caseEl, { y: -14, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });

    if (!finePointer) {
      // touch devices: slow autonomous sway instead of pointer tracking
      gsap.to(caseEl, { rotationY: baseY + 14, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      return;
    }
    var rx = gsap.quickTo(caseEl, 'rotationX', { duration: 0.9, ease: 'power3.out' });
    var ry = gsap.quickTo(caseEl, 'rotationY', { duration: 0.9, ease: 'power3.out' });
    var chips = $$('.hero [data-depth]').map(function (el) {
      return { d: parseFloat(el.getAttribute('data-depth')), x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3.out' }), y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3.out' }) };
    });
    var glow = document.querySelector('.hero__glow');
    var gx = glow ? gsap.quickTo(glow, 'x', { duration: 1.6, ease: 'power2.out' }) : null;
    var hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', function (e) {
      var nx = e.clientX / window.innerWidth - 0.5;
      var ny = e.clientY / window.innerHeight - 0.5;
      rx(baseX - ny * 18);
      ry(baseY + nx * 34);
      chips.forEach(function (c) { c.x(nx * 22 * c.d); c.y(ny * 18 * c.d); });
      if (gx) { gx(nx * 60); }
    });
    hero.addEventListener('pointerleave', function () {
      rx(baseX); ry(baseY);
      chips.forEach(function (c) { c.x(0); c.y(0); });
    });
  });

  /* Company marquee moves horizontally with page scroll */
  safe('marquee', function () {
    gsap.fromTo('#marqueeRow', { xPercent: 0 }, {
      xPercent: -28, ease: 'none',
      scrollTrigger: { trigger: '.companies', start: 'top bottom', end: 'bottom top', scrub: 0.8 }
    });
  });

  /* Employers dashboard: scale/position transition + pointer depth */
  safe('employers', function () {
    gsap.fromTo('.dash', { scale: 0.86, y: 60, rotate: -2 }, {
      scale: 1, y: 0, rotate: 0, ease: 'none',
      scrollTrigger: { trigger: '.employers__card', start: 'top 85%', end: 'center 55%', scrub: 0.8 }
    });
    gsap.fromTo('.dash-chip--a', { y: 80, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.employers__card', start: 'top 75%', end: 'center 60%', scrub: 0.8 } });
    gsap.fromTo('.dash-chip--b', { y: 120, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.employers__card', start: 'top 70%', end: 'center 55%', scrub: 0.8 } });

    if (!finePointer) { return; }
    var vis = document.getElementById('empVisual');
    var layers = $$('[data-depth]', vis).map(function (el) {
      return { d: parseFloat(el.getAttribute('data-depth')), x: gsap.quickTo(el, 'xPercent', { duration: 1, ease: 'power3.out' }), y: gsap.quickTo(el, 'yPercent', { duration: 1, ease: 'power3.out' }) };
    });
    var card = document.querySelector('.employers__card');
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - 0.5;
      var ny = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach(function (l) { l.x(nx * 4 * l.d); l.y(ny * 4 * l.d); });
    });
    card.addEventListener('pointerleave', function () { layers.forEach(function (l) { l.x(0); l.y(0); }); });
  });

  /* How it works: connected timeline fill + step activation */
  safe('timeline', function () {
    gsap.to('#timelineFill', {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '#timeline', start: 'top 62%', end: 'bottom 62%', scrub: 0.5 }
    });
    steps.forEach(function (step) {
      ST.create({
        trigger: step, start: 'top 62%',
        onEnter: function () { activateStep(step, true); },
        onLeaveBack: function () { activateStep(step, false); }
      });
    });
  });

  /* Bento cards: slight image-like scale-in as they enter */
  safe('bento', function () {
    $$('.bento__item').forEach(function (el) {
      gsap.fromTo(el, { scale: 0.96 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 65%', scrub: 0.6 } });
    });
  });

  /* Careers: pinned horizontal scroll on desktop */
  safe('careers', function () {
    var section = document.getElementById('imkoniyatlar');
    var track = document.getElementById('careersTrack');
    var mm = gsap.matchMedia();
    mm.add('(min-width: 961px)', function () {
      section.classList.add('is-pinned');
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      var tween = gsap.to(track, {
        x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: '#careersPin', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 }
      });
      $$('.opp__glyph', track).forEach(function (g) {
        gsap.fromTo(g, { rotate: -20 }, { rotate: 20, ease: 'none', scrollTrigger: { trigger: g.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
      return function () { section.classList.remove('is-pinned'); };
    });
  });

  /* CTA title gentle scale on approach */
  safe('cta', function () {
    gsap.fromTo('.cta__title', { scale: 0.92 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'center center', scrub: 0.6 } });
  });

  /* Footer wordmark rises in */
  safe('footer', function () {
    gsap.fromTo('.footer__word', { yPercent: 40, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });
  });

  /* Category list: preview bubble follows the pointer */
  safe('cat-preview', function () {
    if (!finePointer) { return; }
    var bubble = document.getElementById('catPreview');
    var list = document.getElementById('catList');
    if (!bubble || !list) { return; }
    var use = bubble.querySelector('use');
    var qx = gsap.quickTo(bubble, 'x', { duration: 0.5, ease: 'power3.out' });
    var qy = gsap.quickTo(bubble, 'y', { duration: 0.5, ease: 'power3.out' });
    list.addEventListener('pointermove', function (e) { qx(e.clientX + 70); qy(e.clientY - 10); });
    list.addEventListener('pointerover', function (e) {
      var btn = e.target.closest('button[data-icon]');
      if (!btn) { return; }
      use.setAttribute('href', '#' + btn.getAttribute('data-icon'));
      gsap.to(bubble, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.6)', overwrite: 'auto' });
    });
    list.addEventListener('pointerleave', function () { gsap.to(bubble, { scale: 0, opacity: 0, duration: 0.25, overwrite: 'auto' }); });
  });

  /* Magnetic buttons */
  safe('magnetic', function () {
    if (!finePointer) { return; }
    $$('[data-magnetic]').forEach(function (el) {
      var qx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      var qy = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        qx((e.clientX - r.left - r.width / 2) * 0.22);
        qy((e.clientY - r.top - r.height / 2) * 0.3);
      });
      el.addEventListener('pointerleave', function () { qx(0); qy(0); });
    });
  });

  /* Recalculate trigger positions once fonts/images settle */
  safe('refresh', function () {
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { ST.refresh(); }); }
    window.addEventListener('load', function () { ST.refresh(); });
  });
})();
