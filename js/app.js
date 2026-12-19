/* =====================================================================
   ISH TOP — UI behaviour (jQuery)
   ---------------------------------------------------------------------
   Modules: Store · Header · Smooth scroll · Search & jobs · Bookmarks ·
            Modals · Auth · Companies carousel · Categories ·
            Testimonials · FAQ · Newsletter · Misc
   Animation-only code lives in motion.js; it hooks in via window.ISHTOP.
   ===================================================================== */
(function ($) {
  'use strict';
  if (!$) { return; }

  var D = window.ISHTOP_DATA;
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Shared hooks — motion.js overrides these */
  var ISHTOP = window.ISHTOP = window.ISHTOP || {};
  ISHTOP.refresh = ISHTOP.refresh || function () {};
  ISHTOP.flip = null; // set by motion.js: function (elements, mutate) {}

  /* ---------- helpers ---------- */
  var byId = function (list) { var m = {}; list.forEach(function (x) { m[x.id] = x; }); return m; };
  var companyById = byId(D.companies);
  var catById = byId(D.categories);
  var jobById = byId(D.jobs);
  var icon = function (id) { return '<svg class="ico" aria-hidden="true"><use href="#' + id + '"/></svg>'; };
  var norm = function (s) { return String(s || '').toLowerCase().replace(/[‘’ʻʼ`´]/g, "'").trim(); };

  /* HTML'ga qo'yishdan oldin matnni xavfsiz qilish: vakansiyalar endi bazadan
     (admin panel orqali) keladi, shuning uchun ular HTML sifatida ishlamasligi kerak. */
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  };
  var safeObj = function (o) {
    var r = {};
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      r[k] = typeof v === 'string' ? esc(v) : (Array.isArray(v) ? v.map(esc) : v);
    });
    return r;
  };

  /* Backend (index.php) ulangan bo'lsa ISHTOP_API mavjud; GitHub Pages'da esa yo'q — demo rejim. */
  var API = window.ISHTOP_API || null;

  var Store = {
    get: function (key, fallback) {
      try { var v = localStorage.getItem('ishtop:' + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem('ishtop:' + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    }
  };

  /* ---------- Toasts ---------- */
  function toast(message, kind) {
    var $t = $('<div class="toast' + (kind === 'ok' ? ' toast--ok' : '') + '" role="status"></div>')
      .html(icon(kind === 'ok' ? 'i-check' : 'i-bell') + '<span></span>');
    $t.find('span').text(message);
    $('#toasts').append($t);
    setTimeout(function () {
      $t.addClass('is-out');
      setTimeout(function () { $t.remove(); }, 400);
    }, 3600);
  }
  ISHTOP.toast = toast;

  /* =================================================================
     HEADER: announcement, sticky states, scroll progress, mobile menu
     ================================================================= */
  var $header = $('#siteHeader');
  var $progress = $('.scroll-progress span');
  var lastY = window.scrollY;
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    $progress.css('transform', 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')');
    $header.toggleClass('is-scrolled', y > 60);
    if (!$('body').hasClass('is-locked')) {
      if (y > 420 && y > lastY + 6) { $header.addClass('is-hidden'); }
      else if (y < lastY - 6 || y < 420) { $header.removeClass('is-hidden'); }
    }
    lastY = y;
    ticking = false;
  }
  $(window).on('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  });
  onScroll();

  // Announcement bar (dismiss remembered for the session)
  try { if (sessionStorage.getItem('ishtop:announce') === 'closed') { $('#announce').remove(); } } catch (e) {}
  $('.announce__close').on('click', function () {
    $('#announce').slideUp(250, function () { $(this).remove(); ISHTOP.refresh(); });
    try { sessionStorage.setItem('ishtop:announce', 'closed'); } catch (e) {}
  });

  // Mobile menu
  var $menu = $('#mobileMenu');
  var $burger = $('#burger');
  function setMenu(open) {
    $menu.toggleClass('is-open', open).attr('aria-hidden', String(!open));
    $burger.attr('aria-expanded', String(open));
    $('body').toggleClass('is-locked', open);
    if (open) { setTimeout(function () { $('#menuClose').trigger('focus'); }, 50); }
    else { $burger.trigger('focus'); }
  }
  $burger.on('click', function () { setMenu(true); });
  $('#menuClose').on('click', function () { setMenu(false); });
  $menu.on('click', function (e) { if (e.target === this) { setMenu(false); } });
  $(window).on('resize', function () { if (window.innerWidth > 960 && $menu.hasClass('is-open')) { setMenu(false); } });

  // Active nav link by section in view
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('data-section');
          $('.nav__links a').removeClass('is-active').filter('[data-nav="' + id + '"]').addClass('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $('[data-section]').each(function () { navIO.observe(this); });
  }

  /* =================================================================
     SMOOTH ANCHOR NAVIGATION
     ================================================================= */
  function scrollToTarget(hash) {
    var target = hash === '#bosh' ? document.body : document.querySelector(hash);
    if (!target) { return; }
    var top = hash === '#bosh' ? 0 : target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
    if (history.replaceState) { history.replaceState(null, '', hash); }
  }
  ISHTOP.scrollTo = scrollToTarget;
  $(document).on('click', 'a.js-scroll', function (e) {
    var hash = this.getAttribute('href');
    if (!hash || hash.charAt(0) !== '#') { return; }
    e.preventDefault();
    if ($menu.hasClass('is-open')) {
      $menu.removeClass('is-open').attr('aria-hidden', 'true');
      $burger.attr('aria-expanded', 'false');
      $('body').removeClass('is-locked');
    }
    scrollToTarget(hash);
  });

  /* =================================================================
     SEARCH + JOB LISTINGS
     ================================================================= */
  var state = { cat: 'all', q: '', loc: '', type: '', company: '', savedOnly: false, limit: 9 };
  var PAGE = 6;
  var saved = Store.get('saved', []);
  var applied = Store.get('applied', []);

  // Fill every <select data-options>
  $('select[data-options="locations"]').each(function () {
    var $s = $(this);
    D.locations.forEach(function (l) { $s.append($('<option>').val(l).text(l)); });
  });
  $('select[data-options="categories"]').each(function () {
    var $s = $(this);
    D.categories.forEach(function (c) { $s.append($('<option>').val(c.id).text(c.name)); });
  });

  // Header 03 category chips
  $('#subnavChips').html(D.categories.map(function (c) {
    return '<button type="button" class="tag js-cat" data-cat="' + c.id + '">' + icon(c.icon) + c.short + '</button>';
  }).join(''));

  // Filter toolbar
  function renderFilters() {
    var counts = {};
    D.jobs.forEach(function (j) { counts[j.cat] = (counts[j.cat] || 0) + 1; });
    var html = '<button type="button" class="filter" data-filter="all">Barchasi <small>' + D.jobs.length + '</small></button>';
    html += D.categories.map(function (c) {
      return '<button type="button" class="filter" data-filter="' + c.id + '">' + c.short + ' <small>' + (counts[c.id] || 0) + '</small></button>';
    }).join('');
    html += '<button type="button" class="filter filter--saved" data-filter="saved">' + icon('i-bookmark') + 'Saqlanganlar <small id="savedFilterCount">' + saved.length + '</small></button>';
    $('#jobFilters').html(html);
  }

  function jobCard(j) {
    j = safeObj(j);
    var c = safeObj(companyById[j.company]);
    var isSaved = saved.indexOf(j.id) > -1;
    var verified = c.verified ? '<svg class="ico" aria-label="Tasdiqlangan"><use href="#i-shield"/></svg>' : '';
    var bookmark = '<button type="button" class="bookmark' + (isSaved ? ' is-saved' : '') + '" data-bookmark="' + j.id + '" aria-pressed="' + isSaved + '" aria-label="' + j.title + ' vakansiyasini saqlash">' + icon('i-bookmark') + '</button>';
    var top = '<div class="job__top"><span class="job__logo" style="--c:' + c.color + '">' + c.short + '</span>' +
      '<div class="job__id"><p class="job__company">' + c.name + verified + '</p><h3 class="job__title">' + j.title + '</h3></div>' + bookmark + '</div>';
    var tags = '<div class="job__tags"><span class="chip">' + icon('i-pin') + j.loc + '</span><span class="chip">' + icon('i-case') + j.type + '</span>' +
      (j.hot ? '<span class="chip chip--hot">Shoshilinch</span>' : '') + '</div>';
    var salary = '<p class="job__salary">' + j.salary + '<small>so\'m / oyiga</small></p>';
    var details = '<button type="button" class="btn btn--line btn--sm" data-details="' + j.id + '">Batafsil</button>';
    var posted = '<span class="job__posted">' + icon('i-clock') + j.posted + '</span>';
    var attrs = ' data-id="' + j.id + '" data-cat="' + j.cat + '"';

    if (j.variant === 'wide') {
      return '<article class="job job--wide"' + attrs + '>' +
        '<div class="job__main">' + top + tags + '<p class="job__desc">' + j.desc + '</p>' +
        '<div class="job__skills">' + j.skills.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div></div>' +
        '<div class="job__side"><dl class="job__facts">' +
          '<div><dt>Yo\'nalish</dt><dd>' + catById[j.cat].short + '</dd></div>' +
          '<div><dt>Tajriba</dt><dd>' + j.level + '</dd></div>' +
          '<div><dt>Joylandi</dt><dd>' + j.posted + '</dd></div></dl>' +
          '<div class="job__foot">' + salary + details + '</div></div></article>';
    }
    if (j.variant === 'accent') {
      return '<article class="job job--accent"' + attrs + '>' + top + salary + tags +
        '<div class="job__foot">' + posted + details + '</div></article>';
    }
    return '<article class="job"' + attrs + '>' + top + tags + '<p class="job__desc">' + j.desc + '</p>' +
      '<div class="job__foot">' + salary + details + '</div></article>';
  }

  function renderJobs() {
    $('#jobsGrid').html(D.jobs.map(jobCard).join(''));
    if (root.classList.contains('motion-ok')) { $('#jobsGrid .job').addClass('is-entering'); }
  }

  function matches(j) {
    if (state.savedOnly && saved.indexOf(j.id) === -1) { return false; }
    if (state.cat !== 'all' && j.cat !== state.cat) { return false; }
    if (state.loc && j.loc !== state.loc) { return false; }
    if (state.type && j.type !== state.type) { return false; }
    if (state.company && j.company !== state.company) { return false; }
    if (state.q) {
      var c = companyById[j.company];
      var hay = norm([j.title, c.name, j.keys, j.skills.join(' '), catById[j.cat].name, j.type, j.loc].join(' '));
      var words = norm(state.q).split(/\s+/);
      for (var i = 0; i < words.length; i++) { if (hay.indexOf(words[i]) === -1) { return false; } }
    }
    return true;
  }

  function applyFilters(opts) {
    opts = opts || {};
    var list = D.jobs.filter(matches);
    var visibleIds = list.slice(0, state.limit).map(function (j) { return j.id; });
    var $cards = $('#jobsGrid .job');

    var mutate = function () {
      $cards.each(function () {
        this.style.display = visibleIds.indexOf(this.getAttribute('data-id')) > -1 ? '' : 'none';
      });
    };

    if (opts.animate !== false && typeof ISHTOP.flip === 'function') {
      $cards.removeClass('is-entering');
      ISHTOP.flip($cards.toArray(), mutate);
    } else {
      mutate();
    }

    // Toolbar state
    var activeFilter = state.savedOnly ? 'saved' : state.cat;
    $('#jobFilters .filter').removeClass('is-active').attr('aria-pressed', 'false')
      .filter('[data-filter="' + activeFilter + '"]').addClass('is-active').attr('aria-pressed', 'true');
    $('.js-cat').removeClass('is-active').filter('[data-cat="' + state.cat + '"]').addClass('is-active');

    // Meta + active query chips
    var filtered = state.q || state.loc || state.type || state.company || state.cat !== 'all' || state.savedOnly;
    $('#jobsMeta').html('<b>' + list.length + '</b> ta vakansiya' + (filtered ? ' topildi' : ' — eng so\'nggi e\'lonlar'));
    var chips = [];
    if (state.q) { chips.push(['q', '«' + state.q + '»']); }
    if (state.loc) { chips.push(['loc', state.loc]); }
    if (state.type) { chips.push(['type', state.type]); }
    if (state.company) { chips.push(['company', companyById[state.company].name]); }
    $('#activeQuery').prop('hidden', !chips.length).html(chips.map(function (c) {
      return '<span class="qchip">' + $('<i>').text(c[1]).html() + '<button type="button" data-clear="' + c[0] + '" aria-label="Filtrni olib tashlash">' + icon('i-x') + '</button></span>';
    }).join(''));

    $('#jobsEmpty').prop('hidden', list.length > 0);
    $('#jobsGrid').prop('hidden', list.length === 0);
    $('#jobsMore').parent().prop('hidden', list.length <= state.limit);

    // keep both search forms in sync with state
    $('.js-search-form').each(function () {
      $(this).find('[name="q"]').val(state.q);
      $(this).find('[name="loc"]').val(state.loc);
      $(this).find('[name="cat"]').val(state.cat === 'all' ? '' : state.cat);
    });

    if (opts.animate === false) { ISHTOP.refresh(); }
  }

  function goToJobs() { scrollToTarget('#vakansiyalar'); }

  function setFilter(patch, scroll) {
    $.extend(state, patch);
    state.limit = 9;
    applyFilters();
    if (scroll) { goToJobs(); }
  }
  ISHTOP.setFilter = setFilter;

  renderFilters();
  renderJobs();
  applyFilters({ animate: false });

  // Search form submit (Header 03 + hero)
  $('.js-search-form').on('submit', function (e) {
    e.preventDefault();
    var $f = $(this);
    setFilter({
      q: $.trim($f.find('[name="q"]').val()),
      loc: $f.find('[name="loc"]').val() || '',
      cat: $f.find('[name="cat"]').val() || 'all',
      type: '', company: '', savedOnly: false
    }, true);
    // BACKEND INTEGRATION POINT: GET /api/jobs?q=&loc=&cat= — replace client-side filtering.
  });

  // Popular search tags
  $(document).on('click', '.js-tag', function () {
    var q = $(this).data('q');
    var type = $(this).data('type');
    setFilter({ q: q || '', type: type || '', cat: 'all', loc: '', company: '', savedOnly: false }, true);
  });
  // Category chips (Header 03) and category list
  $(document).on('click', '.js-cat', function () {
    setFilter({ cat: $(this).data('cat'), savedOnly: false, company: '' }, true);
  });
  // Employment type buttons (careers section)
  $(document).on('click', '.js-type', function () {
    setFilter({ type: $(this).data('type'), cat: 'all', q: '', loc: '', company: '', savedOnly: false }, true);
  });
  // Filter toolbar
  $('#jobFilters').on('click', '.filter', function () {
    var f = $(this).data('filter');
    if (f === 'saved') { setFilter({ savedOnly: !state.savedOnly }); }
    else { setFilter({ cat: f, savedOnly: false }); }
  });
  // Remove single active chip
  $('#activeQuery').on('click', '[data-clear]', function () {
    var key = $(this).data('clear');
    var patch = {}; patch[key] = '';
    setFilter(patch);
  });
  // Reset all
  $(document).on('click', '.js-reset', function () {
    setFilter({ cat: 'all', q: '', loc: '', type: '', company: '', savedOnly: false });
  });
  // Load more
  $('#jobsMore').on('click', function () {
    state.limit += PAGE;
    applyFilters();
  });

  // Card pointer spotlight
  $('#jobsGrid').on('pointermove', '.job', function (e) {
    var r = this.getBoundingClientRect();
    this.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    this.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
  // Card click opens details (except on inner buttons)
  $('#jobsGrid').on('click', '.job', function (e) {
    if ($(e.target).closest('button, a').length) { return; }
    openJob($(this).data('id'));
  });
  $(document).on('click', '[data-details]', function () { openJob($(this).data('details')); });

  /* =================================================================
     BOOKMARKS
     ================================================================= */
  function updateSavedUI() {
    var n = saved.length;
    $('#savedCount').text(n).prop('hidden', n === 0);
    $('#savedFilterCount').text(n);
    $('[data-bookmark]').each(function () {
      var on = saved.indexOf($(this).data('bookmark')) > -1;
      $(this).toggleClass('is-saved', on).attr('aria-pressed', String(on));
    });
  }
  $(document).on('click', '[data-bookmark]', function (e) {
    e.stopPropagation();
    var id = $(this).data('bookmark');
    var idx = saved.indexOf(id);
    if (idx > -1) { saved.splice(idx, 1); toast('Saqlanganlardan olib tashlandi'); }
    else { saved.push(id); toast('Vakansiya saqlandi', 'ok'); }
    Store.set('saved', saved);
    // BACKEND INTEGRATION POINT: POST/DELETE /api/me/saved/{jobId}
    $(this).removeClass('pop'); void this.offsetWidth; $(this).addClass('pop');
    $('#savedToggle').removeClass('bump'); void document.getElementById('savedToggle').offsetWidth; $('#savedToggle').addClass('bump');
    updateSavedUI();
    if (state.savedOnly) { applyFilters(); }
  });
  function showSaved() {
    if (!saved.length) { toast("Hali saqlangan vakansiya yo'q. Kartadagi belgini bosing."); goToJobs(); return; }
    setFilter({ savedOnly: true, cat: 'all', q: '', loc: '', type: '', company: '' }, true);
  }
  $('#savedToggle').on('click', showSaved);
  $('.js-saved-link').on('click', function (e) { e.preventDefault(); showSaved(); });
  updateSavedUI();

  /* =================================================================
     MODALS (shared open/close, focus return, Esc)
     ================================================================= */
  var lastFocus = null;
  function openModal(id) {
    var $m = $('#' + id);
    lastFocus = document.activeElement;
    $m.addClass('is-open').attr('aria-hidden', 'false');
    $('body').addClass('is-locked');
    setTimeout(function () {
      var f = $m.find('.modal__panel').find('input, button, a').filter(':visible').not('.modal__close').first();
      (f.length ? f : $m.find('.modal__close')).trigger('focus');
    }, 80);
  }
  function closeModal($m) {
    $m.removeClass('is-open').attr('aria-hidden', 'true');
    if (!$('.modal.is-open').length && !$menu.hasClass('is-open')) { $('body').removeClass('is-locked'); }
    if (lastFocus && lastFocus.focus) { lastFocus.focus({ preventScroll: true }); }
  }
  $(document).on('click', '.modal [data-close]', function () { closeModal($(this).closest('.modal')); });
  $(document).on('keydown', function (e) {
    if (e.key !== 'Escape') { return; }
    var $open = $('.modal.is-open').last();
    if ($open.length) { closeModal($open); }
    else if ($menu.hasClass('is-open')) { setMenu(false); }
  });
  // Simple focus trap
  $(document).on('keydown', '.modal.is-open', function (e) {
    if (e.key !== 'Tab') { return; }
    var $f = $(this).find('.modal__panel').find('a[href], button, input, select, textarea').filter(':visible:not([disabled])');
    if (!$f.length) { return; }
    var first = $f[0], last = $f[$f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* Job details drawer */
  function openJob(id) {
    var j = jobById[id];
    if (!j) { return; }
    j = safeObj(j);
    var c = safeObj(companyById[j.company]);
    var det = D.catDetails[j.cat];
    var isApplied = applied.indexOf(j.id) > -1;
    var isSaved = saved.indexOf(j.id) > -1;
    var list = function (arr) { return '<ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
    $('#jobModalBody').html(
      '<div class="jd__head"><span class="job__logo" style="--c:' + c.color + '">' + c.short + '</span>' +
        '<div><p class="job__company">' + c.name + (c.verified ? icon('i-shield') : '') + '</p><p class="job__posted">' + icon('i-clock') + j.posted + '</p></div></div>' +
      '<h2 class="jd__title" id="jobModalTitle">' + j.title + '</h2>' +
      '<div class="jd__grid">' +
        '<div class="jd__cell"><small>Maosh</small><b>' + j.salary + ' so\'m</b></div>' +
        '<div class="jd__cell"><small>Hudud</small><b>' + j.loc + '</b></div>' +
        '<div class="jd__cell"><small>Ish turi</small><b>' + j.type + '</b></div>' +
        '<div class="jd__cell"><small>Tajriba</small><b>' + j.level + '</b></div>' +
      '</div>' +
      '<div class="jd__sec"><h3>Vakansiya haqida</h3><p>' + j.desc + '</p></div>' +
      '<div class="jd__sec"><h3>Vazifalar</h3>' + list(det.duties) + '</div>' +
      '<div class="jd__sec"><h3>Talablar</h3>' + list(det.reqs) + '</div>' +
      '<div class="jd__sec"><h3>Ko\'nikmalar</h3><div class="job__skills">' + j.skills.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div></div>' +
      '<div class="jd__actions">' +
        (API && j.dbId
          // Backend bor: ariza server formasi orqali yuboriladi (ariza.php)
          ? '<a class="btn btn--primary btn--lg" href="' + API.apply + '?id=' + encodeURIComponent(j.dbId) + '">Ariza yuborish ' + icon('i-send') + '</a>'
          // Demo rejim (GitHub Pages): ariza faqat brauzerda belgilanadi
          : '<button type="button" class="btn btn--primary btn--lg js-apply' + (isApplied ? ' is-done' : '') + '" data-apply="' + j.id + '">' +
              (isApplied ? icon('i-check') + 'Ariza yuborilgan' : 'Ariza yuborish ' + icon('i-send')) + '</button>') +
        '<button type="button" class="bookmark' + (isSaved ? ' is-saved' : '') + '" style="width:56px;height:56px" data-bookmark="' + j.id + '" aria-pressed="' + isSaved + '" aria-label="Saqlash">' + icon('i-bookmark') + '</button>' +
      '</div>'
    );
    openModal('jobModal');
  }
  $(document).on('click', '.js-apply', function () {
    var $b = $(this);
    var id = $b.data('apply');
    if (applied.indexOf(id) > -1) { return; }
    $b.prop('disabled', true).text('Yuborilmoqda…');
    // Demo rejim. Backend ulanganda ariza ariza.php server formasi orqali yuboriladi.
    setTimeout(function () {
      applied.push(id);
      Store.set('applied', applied);
      $b.prop('disabled', false).addClass('is-done').html(icon('i-check') + 'Ariza yuborilgan');
      toast('Arizangiz yuborildi. Javob kelganda xabar beramiz.', 'ok');
    }, 700);
  });

  /* =================================================================
     AUTH (frontend only)
     ================================================================= */
  var $authForm = $('#authForm');
  function setAuthTab(tab) {
    var login = tab === 'login';
    $('.auth-tab').removeClass('is-active').attr('aria-selected', 'false').filter('[data-tab="' + tab + '"]').addClass('is-active').attr('aria-selected', 'true');
    $authForm.toggleClass('is-login', login).attr('data-mode', tab);
    $('#authTitle').text(login ? 'Xush kelibsiz' : 'Profil oching');
    $authForm.find('[name="password"]').attr('autocomplete', login ? 'current-password' : 'new-password');
    $authForm.find('.form-field').removeClass('has-error').find('.form-err').text('');
  }
  $(document).on('click', '.js-auth', function (e) {
    e.preventDefault();
    if ($menu.hasClass('is-open')) { $menu.removeClass('is-open').attr('aria-hidden', 'true'); $burger.attr('aria-expanded', 'false'); }
    setAuthTab($(this).data('auth') || 'register');
    var role = $(this).data('role') || 'seeker';
    $authForm.find('[name="role"][value="' + role + '"]').prop('checked', true);
    openModal('authModal');
  });
  $('.auth-tab').on('click', function () { setAuthTab($(this).data('tab')); });

  function fieldError($input, msg) {
    var $f = $input.closest('.form-field');
    $f.toggleClass('has-error', !!msg).find('.form-err').text(msg || '');
    return !msg;
  }
  $authForm.on('input', 'input', function () { fieldError($(this), ''); });
  $authForm.on('submit', function (e) {
    e.preventDefault();
    var mode = $authForm.attr('data-mode');
    var ok = true;
    var $name = $authForm.find('[name="name"]');
    var $phone = $authForm.find('[name="phone"]');
    var $pass = $authForm.find('[name="password"]');
    var digits = $phone.val().replace(/\D/g, '');
    if (mode === 'register') { ok = fieldError($name, $.trim($name.val()).length < 2 ? 'Ismingizni kiriting' : '') && ok; }
    ok = fieldError($phone, /^(998)?\d{9}$/.test(digits) ? '' : "Telefon raqam noto'g'ri, masalan +998 90 123 45 67") && ok;
    ok = fieldError($pass, $pass.val().length >= 8 ? '' : 'Parol kamida 8 ta belgidan iborat bo\'lsin') && ok;
    if (!ok) { $authForm.find('.has-error input').first().trigger('focus'); return; }
    // BACKEND INTEGRATION POINT: POST /api/auth/login  |  POST /api/auth/register {role, name, phone, password}
    closeModal($('#authModal'));
    $authForm[0].reset();
    toast(mode === 'login' ? "Demo rejim: kirish backend ulangandan so'ng ishlaydi." : "Demo rejim: ro'yxatdan o'tish so'rovi qabul qilindi.", 'ok');
  });

  /* Legal */
  $(document).on('click', '.js-legal', function () {
    var doc = D.legal[$(this).data('legal')];
    $('#legalTitle').text(doc.title);
    $('#legalBody').html(doc.html);
    openModal('legalModal');
  });

  /* =================================================================
     COMPANIES: marquee + carousel
     ================================================================= */
  var openCount = {};
  D.jobs.forEach(function (j) { openCount[j.company] = (openCount[j.company] || 0) + 1; });

  var names = D.companies.map(function (c) { return '<span>' + c.name + '</span>'; }).join('');
  $('#marqueeRow').html(names + names);

  $('#compTrack').html(D.companies.map(function (c) {
    var n = openCount[c.id] || 0;
    return '<article class="comp" style="--c:' + c.color + '">' +
      '<span class="comp__logo">' + c.short + '</span>' +
      '<div><h3 class="comp__name">' + c.name + '</h3><p class="comp__sector">' + c.sector + ' · ' + c.city + '</p></div>' +
      '<div class="comp__foot"><span><b>' + n + '</b> ta ochiq vakansiya</span>' +
      '<button type="button" class="comp__go" data-company="' + c.id + '" aria-label="' + c.name + ' vakansiyalari">' + icon('i-arrow-ur') + '</button></div>' +
    '</article>';
  }).join(''));

  $(document).on('click', '[data-company]', function () {
    var id = $(this).data('company');
    if (!openCount[id]) { toast("Bu kompaniyada hozircha ochiq vakansiya yo'q"); return; }
    setFilter({ company: id, cat: 'all', q: '', loc: '', type: '', savedOnly: false }, true);
  });

  var carousel = document.getElementById('compCarousel');
  function stepSize() {
    var card = carousel.querySelector('.comp');
    return card ? (card.getBoundingClientRect().width + 18) * (window.innerWidth > 760 ? 2 : 1) : 300;
  }
  function updateCarousel() {
    var max = carousel.scrollWidth - carousel.clientWidth;
    var ratio = carousel.clientWidth / carousel.scrollWidth;
    var p = max > 0 ? carousel.scrollLeft / max : 0;
    var w = Math.max(10, ratio * 100);
    $('#compProgress').css({ width: w + '%', transform: 'translateX(' + (p * (100 / w - 1) * 100) + '%)' });
    $('#compPrev').prop('disabled', carousel.scrollLeft <= 2);
    $('#compNext').prop('disabled', carousel.scrollLeft >= max - 2);
  }
  $('#compPrev').on('click', function () { carousel.scrollBy({ left: -stepSize(), behavior: reduceMotion ? 'auto' : 'smooth' }); });
  $('#compNext').on('click', function () { carousel.scrollBy({ left: stepSize(), behavior: reduceMotion ? 'auto' : 'smooth' }); });
  $(carousel).on('scroll', function () { requestAnimationFrame(updateCarousel); });
  $(window).on('resize', updateCarousel);
  updateCarousel();

  // Mouse drag to scroll (touch already scrolls natively)
  (function () {
    var down = false, moved = false, startX = 0, startLeft = 0;
    carousel.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) { return; }
      down = true; moved = false; startX = e.clientX; startLeft = carousel.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) { return; }
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; carousel.classList.add('is-dragging'); }
      if (moved) { carousel.scrollLeft = startLeft - dx; }
    });
    window.addEventListener('pointerup', function () {
      if (!down) { return; }
      down = false;
      if (moved) {
        carousel.classList.remove('is-dragging');
        // snap to the nearest card after a drag
        var s = stepSize() / (window.innerWidth > 760 ? 2 : 1);
        carousel.scrollTo({ left: Math.round(carousel.scrollLeft / s) * s, behavior: 'smooth' });
      }
    });
    carousel.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  })();

  /* =================================================================
     POPULAR CATEGORIES LIST
     ================================================================= */
  $('#catList').html(D.categories.map(function (c, i) {
    return '<li class="cat-row" data-reveal style="--d:' + (i * 0.06) + 's"><button type="button" class="js-cat" data-cat="' + c.id + '" data-icon="' + c.icon + '">' +
      '<span class="cat-row__idx">' + ('0' + (i + 1)).slice(-2) + '</span>' +
      '<span class="cat-row__name">' + c.name + '</span>' +
      '<span class="cat-row__roles">' + c.roles + '</span>' +
      '<span class="cat-row__go">' + icon('i-arrow-r') + '</span></button></li>';
  }).join(''));

  /* =================================================================
     TESTIMONIALS
     ================================================================= */
  var tIndex = 0, tTimer = null;
  var $people = $('#testiPeople');
  $people.html(D.testimonials.map(function (t, i) {
    return '<button type="button" class="person" role="tab" aria-selected="false" data-t="' + i + '">' +
      '<span class="av" style="--c:' + t.color + '">' + t.initials + '</span>' +
      '<span><b>' + t.name + '</b><small>' + t.role + '</small></span>' +
      '<span class="person__bar"><i></i></span></button>';
  }).join(''));

  function showTesti(i, instant) {
    tIndex = (i + D.testimonials.length) % D.testimonials.length;
    var t = D.testimonials[tIndex];
    var $p = $people.find('.person');
    $p.attr('aria-selected', 'false');
    void $people[0].offsetWidth; // restart progress bar animation
    $p.eq(tIndex).attr('aria-selected', 'true');
    $('#testiCount').text(('0' + (tIndex + 1)).slice(-2) + ' / ' + ('0' + D.testimonials.length).slice(-2));
    var fill = function () {
      $('#testiQuote').text(t.quote);
      $('#testiCap').html('<span class="av" style="--c:' + t.color + '">' + t.initials + '</span><span><b>' + t.name + '</b> · ' + t.role + '</span><span class="testi__stars" aria-label="5 yulduz">★★★★★</span>');
    };
    if (instant || reduceMotion) { fill(); return; }
    $('#testiQuote, #testiCap').stop(true).fadeTo(180, 0, function () {
      if (this.id === 'testiQuote') { fill(); }
      $(this).fadeTo(380, 1);
    });
  }
  function startTesti() {
    clearInterval(tTimer);
    if (reduceMotion) { return; }
    tTimer = setInterval(function () { showTesti(tIndex + 1); }, 7000);
  }
  $people.on('click', '.person', function () { showTesti(+$(this).data('t')); startTesti(); });
  $('#testiPrev').on('click', function () { showTesti(tIndex - 1); startTesti(); });
  $('#testiNext').on('click', function () { showTesti(tIndex + 1); startTesti(); });
  $('.testi').on('mouseenter focusin', function () { clearInterval(tTimer); $(this).addClass('is-paused'); })
             .on('mouseleave focusout', function (e) {
               if (e.type === 'focusout' && this.contains(e.relatedTarget)) { return; }
               $(this).removeClass('is-paused'); showTesti(tIndex, true); startTesti();
             });
  showTesti(0, true);
  startTesti();

  /* =================================================================
     FAQ ACCORDION
     ================================================================= */
  $('.acc__body[hidden]').removeAttr('hidden').hide();
  $('#faqAccordion').on('click', '.acc__head', function () {
    var $head = $(this);
    var open = $head.attr('aria-expanded') === 'true';
    var speed = reduceMotion ? 0 : 320;
    $('#faqAccordion .acc__head[aria-expanded="true"]').not($head).attr('aria-expanded', 'false')
      .next('.acc__body').stop(true).slideUp(speed);
    $head.attr('aria-expanded', String(!open)).next('.acc__body').stop(true)[open ? 'slideUp' : 'slideDown'](speed, function () { ISHTOP.refresh(); });
  });

  /* =================================================================
     NEWSLETTER
     ================================================================= */
  $('#newsletter').on('submit', function (e) {
    e.preventDefault();
    var $f = $(this);
    var email = $.trim($('#nlEmail').val());
    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    $f.toggleClass('has-error', !valid);
    if (!valid) {
      $('#nlMsg').removeClass('is-ok').addClass('is-error').text(email ? "Elektron pochta manzili noto'g'ri." : 'Elektron pochtangizni kiriting.');
      $('#nlEmail').trigger('focus');
      return;
    }
    $f.find('button').prop('disabled', true);

    if (!API) {
      // Demo rejim (GitHub Pages): server yo'q
      setTimeout(function () {
        $('#nlMsg').removeClass('is-error').addClass('is-ok').text('Demo rejim: obuna faqat PHP server ulanganda saqlanadi.');
        $('#nlEmail').val('');
        $f.find('button').prop('disabled', false);
      }, 500);
      return;
    }

    // Haqiqiy so'rov: api/subscribe.php (server tekshiradi va MySQL'ga yozadi)
    $.ajax({
      url: API.subscribe,
      method: 'POST',
      dataType: 'json',
      data: { email: email, _csrf: API.csrf }
    }).done(function (res) {
      $('#nlMsg').removeClass('is-error').addClass('is-ok').text(res.message);
      $('#nlEmail').val('');
    }).fail(function (xhr) {
      var msg = (xhr.responseJSON && xhr.responseJSON.message) || "Server bilan aloqa yo'q. Keyinroq urinib ko'ring.";
      $f.addClass('has-error');
      $('#nlMsg').removeClass('is-ok').addClass('is-error').text(msg);
    }).always(function () {
      $f.find('button').prop('disabled', false);
    });
  });
  // JS'siz yuborilgan forma natijasi (index.php sessiyadan uzatadi)
  if (API && API.newsletter) {
    $('#nlMsg').addClass(API.newsletter.ok ? 'is-ok' : 'is-error').text(API.newsletter.message);
  }
  $('#nlEmail').on('input', function () { $('#newsletter').removeClass('has-error'); $('#nlMsg').text('').removeClass('is-error is-ok'); });

  /* =================================================================
     MISC
     ================================================================= */
  // Social links are placeholders until real profiles exist
  $('.js-placeholder').on('click', function (e) {
    e.preventDefault();
    toast($(this).attr('aria-label') + ' sahifasi havolasi tez orada qo\'shiladi');
  });
  $('#year').text(new Date().getFullYear());

  // Primary-button inner glow follows pointer
  if (finePointer) {
    $(document).on('pointermove', '.btn--primary', function (e) {
      var r = this.getBoundingClientRect();
      this.style.setProperty('--bx', (e.clientX - r.left) + 'px');
      this.style.setProperty('--by', (e.clientY - r.top) + 'px');
    });
  }
})(window.jQuery);
