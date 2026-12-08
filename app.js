/* ============================================================================
   app.js — language engine, project rendering, filtering, search,
   spotlight, project modal, clipboard toast.
   No dependencies, no build step. Reads UI / PROJECTS from projects-data.js.
   ========================================================================= */

(function () {
  'use strict';

  var EMAIL = 'saadmohanad532@gmail.com';
  var LS_KEY = 'ms-lang';
  var TITLES = {
    en: 'Mohanad Saad — Software Engineer | Business Systems & Automated Pipelines Developer',
    ar: 'مهند سعد — مهندس برمجيات | مطور أنظمة الأعمال وخطوط المعالجة الآلية'
  };
  var CATEGORIES = ['desktop', 'backend', 'automation', 'frontend'];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var lang = 'en';
  var activeFilter = 'all';
  var query = '';
  var currentProject = null;
  var currentImage = 0;
  var lastFocus = null;
  var toastTimer = null;
  var activeProjects = normalizeProjects(typeof PROJECTS !== 'undefined' ? PROJECTS : []);

  function getMedia(p) {
    var list = [];
    if (Array.isArray(p.media) && p.media.length) {
      list = p.media.filter(function (m) { return m && m.src; }).map(function (m, idx) {
        return {
          type: m.type === 'video' ? 'video' : 'image',
          src: m.src,
          cover: Boolean(m.cover),
          _idx: idx
        };
      });
      list.sort(function (a, b) {
        if (a.cover === b.cover) return a._idx - b._idx;
        return a.cover ? -1 : 1;
      });
    } else if (Array.isArray(p.images) && p.images.length) {
      list = p.images.map(function (src, idx) {
        return { type: 'image', src: src, cover: idx === 0 };
      });
    }
    return list;
  }

  function normalizeProjects(raw) {
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(function (p) { return p && p.id && p.visible !== false; })
      .map(function (p, idx) {
        return Object.assign({}, p, { _order: typeof p.order === 'number' ? p.order : idx + 1 });
      })
      .sort(function (a, b) { return a._order - b._order; });
  }

  function updateMetricCount() {
    var el = $('#metricProjectCount');
    if (el) el.textContent = String(activeProjects.length);
  }

  var modal = $('#modal');
  var modalBody = $('#modalBody');
  var modalDialog = $('#modalDialog');

  /* ------------------------------------------------------------- i18n ---- */

  function t(key) {
    var dict = UI[lang] || UI.en;
    return dict[key] || UI.en[key] || key;
  }

  function applyI18n(root) {
    root = root || document;
    $$('[data-i18n]', root).forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    $$('[data-i18n-ph]', root).forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    $$('[data-i18n-aria]', root).forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
  }

  function setLang(next, persist) {
    lang = next === 'ar' ? 'ar' : 'en';
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (persist !== false) {
      try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
    }
    document.title = TITLES[lang];

    applyI18n();
    renderFilters();
    renderProjects();

    if (currentProject) {
      renderModal(currentProject, currentImage);
    }
  }

  /* --------------------------------------------------------- rendering ---- */

  function categoryLabel(cat) {
    return t('filter.' + cat);
  }

  function usedCategories() {
    var seen = {};
    activeProjects.forEach(function (p) { seen[p.category] = true; });
    return ['all'].concat(CATEGORIES.filter(function (c) { return seen[c]; }));
  }

  function renderFilters() {
    var host = $('#filters');
    if (!host) return;
    host.innerHTML = '';
    usedCategories().forEach(function (cat) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter';
      b.setAttribute('data-cat', cat);
      b.setAttribute('aria-pressed', cat === activeFilter ? 'true' : 'false');
      b.textContent = categoryLabel(cat);
      b.addEventListener('click', function () {
        activeFilter = cat;
        $$('.filter', host).forEach(function (el) {
          el.setAttribute('aria-pressed', el === b ? 'true' : 'false');
        });
        renderProjects();
      });
      host.appendChild(b);
    });
  }

  function matches(p) {
    if (activeFilter !== 'all' && p.category !== activeFilter) return false;
    if (!query) return true;
    var q = query.toLowerCase();
    var hay = [
      p.title.en, p.title.ar,
      p.summary.en, p.summary.ar,
      p.challenge ? (p.challenge.en + ' ' + p.challenge.ar) : '',
      (p.flow || []).map(function (s) { return s.en + ' ' + s.ar; }).join(' '),
      (p.bullets || []).map(function (b) { return b.en + ' ' + b.ar; }).join(' '),
      (p.stack || []).join(' '),
      UI.en['filter.' + p.category] || '',
      UI.ar['filter.' + p.category] || ''
    ].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatTitle(text) {
    return esc(text).replace(/\(([A-Za-z0-9_.\s-]+)\)/g, '<span class="bidi-iso">($1)</span>');
  }

  function pills(list) {
    return list.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('');
  }

  function renderProjects() {
    var grid = $('#projectGrid');
    if (!grid) return;
    updateMetricCount();
    var list = activeProjects.filter(matches);
    grid.innerHTML = '';

    list.forEach(function (p, i) {
      var links = '';
      if (p.links && p.links.demo) {
        links += '<a href="' + esc(p.links.demo) + '" target="_blank" rel="noopener">' + esc(t('card.demo')) + '</a>';
      }
      if (p.links && p.links.source) {
        links += '<a href="' + esc(p.links.source) + '" target="_blank" rel="noopener">' + esc(t('card.source')) + '</a>';
      }

      var card = document.createElement('article');
      card.className = 'card';
      card.setAttribute('data-id', p.id);
      card.style.setProperty('--d', Math.min(i * 70, 280) + 'ms');

      card.innerHTML =
        '<div class="card__top">' +
          '<div class="card__tags">' +
            '<span class="badge">' + esc(categoryLabel(p.category)) + '</span>' +
            (p.featured ? '<span class="flag">' + esc(t('card.flag')) + '</span>' : '') +
          '</div>' +
          '<div class="card__meta">' +
            '<span class="live" title="' + esc(t('card.status')) + '">' +
              '<i class="live__dot" aria-hidden="true"></i>' + esc(t('card.status')) +
            '</span>' +
            '<span class="card__idx">' + String(i + 1).padStart(2, '0') + '</span>' +
          '</div>' +
        '</div>' +
        '<h3>' + formatTitle(p.title[lang] || p.title.en) + '</h3>' +
        '<p class="card__sum">' + esc(p.summary[lang] || p.summary.en) + '</p>' +
        ((p.stack && p.stack.length) ? '<div class="tags">' + pills(p.stack) + '</div>' : '') +
        '<div class="card__foot">' +
          '<button class="case-btn" type="button" data-open="' + esc(p.id) + '">' +
            esc(t('card.case')) +
            '<svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">' +
              '<path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>' +
          '</button>' +
          (links ? '<div class="card__links">' + links + '</div>' : '') +
        '</div>';

      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', (e.clientX - r.left) + 'px');
        card.style.setProperty('--mouse-y', (e.clientY - r.top) + 'px');
      });

      card.addEventListener('click', function (e) {
        var trigger = e.target.closest('[data-open]');
        if (trigger) {
          openProject(trigger.getAttribute('data-open'));
          return;
        }
        if (e.target.closest('a')) return;
        openProject(p.id);
      });

      grid.appendChild(card);
      observeReveal(card);
    });

    var empty = $('#empty');
    if (empty) empty.hidden = list.length !== 0;
  }

  /* ------------------------------------------------------------- modal ---- */

  function stageHtml(p, media, idx) {
    var item = media[idx] || media[0];
    if (item.type === 'video') {
      return '<video id="csMainVideo" class="cs__video" controls playsinline preload="metadata" src="' +
        esc(item.src) + '"></video>';
    }
    return '<img id="csMainImg" src="' + esc(item.src) +
      '" alt="' + esc(p.title[lang] || p.title.en) + '">';
  }

  function previewHtml(p) {
    var media = getMedia(p);
    if (media.length) {
      var thumbs = media.length > 1
        ? '<div class="cs__thumbs">' + media.map(function (item, i) {
            var inner = item.type === 'video'
              ? '<span class="cs__vthumb">' +
                  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>' +
                  '<span>' + esc(t('modal.video')) + '</span>' +
                '</span>'
              : '<img src="' + esc(item.src) + '" alt="" loading="lazy">';
            return '<button class="cs__thumb' + (item.type === 'video' ? ' cs__thumb--video' : '') + '" type="button" data-img="' + i + '" aria-pressed="' +
              (i === currentImage ? 'true' : 'false') + '">' + inner + '</button>';
          }).join('') + '</div>'
        : '';
      return '<div class="cs__preview" id="csStage">' + stageHtml(p, media, currentImage) + '</div>' + thumbs;
    }
    var stageChips = (p.stack && p.stack.length)
      ? '<div class="cs__plate-stack">' + pills(p.stack) + '</div>'
      : '';
    return '<div class="cs__plate" role="img" aria-label="' + esc(t('modal.noShot')) + '">' +
      '<span class="cs__plate-mark" aria-hidden="true">MS</span>' +
      '<span class="cs__plate-note">' + esc(t('modal.noShot')) + '</span>' +
      stageChips +
    '</div>';
  }

  function renderModal(p, imageIndex) {
    var media = getMedia(p);
    currentImage = Math.min(imageIndex || 0, Math.max(media.length - 1, 0));

    var challenge = p.challenge
      ? '<div class="cs__block"><h3>' + esc(t('modal.challenge')) + '</h3><p>' +
          esc(p.challenge[lang] || p.challenge.en) + '</p></div>'
      : '';

    var flow = (p.flow && p.flow.length)
      ? '<div class="cs__block"><h3>' + esc(t('modal.flow')) + '</h3><ol class="cs__flow">' +
          p.flow.map(function (s) { return '<li>' + esc(s[lang] || s.en) + '</li>'; }).join('') +
        '</ol></div>'
      : '';

    var scope = (p.bullets && p.bullets.length)
      ? '<div class="cs__block"><h3>' + esc(t('modal.scope')) + '</h3><ul class="cs__list">' +
          p.bullets.map(function (b) { return '<li>' + esc(b[lang] || b.en) + '</li>'; }).join('') +
        '</ul></div>'
      : '';

    var stack = (p.stack && p.stack.length)
      ? '<div class="cs__block"><h3>' + esc(t('modal.stack')) + '</h3><div class="cs__stack">' + pills(p.stack) + '</div></div>'
      : '';

    modalBody.innerHTML =
      '<article class="cs">' +
        '<div class="cs__head">' +
          '<div class="cs__badge-row">' +
            '<span class="badge">' + esc(categoryLabel(p.category)) + '</span>' +
            (p.featured ? '<span class="flag">' + esc(t('card.flag')) + '</span>' : '') +
            '<span class="live"><i class="live__dot" aria-hidden="true"></i>' + esc(t('card.status')) + '</span>' +
          '</div>' +
          '<h2 id="modalTitle">' + formatTitle(p.title[lang] || p.title.en) + '</h2>' +
        '</div>' +
        previewHtml(p) +
        '<div class="cs__grid">' +
          '<div class="cs__block"><h3>' + esc(t('modal.overview')) + '</h3><p>' + esc(p.summary[lang] || p.summary.en) + '</p></div>' +
          challenge +
          flow +
          scope +
          stack +
        '</div>' +
        ((p.links && (p.links.demo || p.links.source)) ?
          '<div class="cs__links">' +
            (p.links.demo ? '<a href="' + esc(p.links.demo) + '" target="_blank" rel="noopener">' + esc(t('card.demo')) + '</a>' : '') +
            (p.links.source ? '<a href="' + esc(p.links.source) + '" target="_blank" rel="noopener">' + esc(t('card.source')) + '</a>' : '') +
          '</div>' : '') +
      '</article>';

    $$('.cs__thumb', modalBody).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-img'), 10) || 0;
        currentImage = i;
        var stage = $('#csStage', modalBody);
        if (stage) stage.innerHTML = stageHtml(p, media, i);
        $$('.cs__thumb', modalBody).forEach(function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
      });
    });
  }

  function focusNoScroll(el) {
    if (!el || typeof el.focus !== 'function') return;
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      el.focus();
    }
  }

  function openProject(id) {
    var p = activeProjects.filter(function (x) { return x.id === id; })[0];
    if (!p || !modal || !modalDialog) return;
    if (modal.hidden) {
      lastFocus = document.activeElement;
    }
    currentProject = p;
    currentImage = 0;
    renderModal(p, 0);
    modal.hidden = false;
    document.body.classList.add('is-locked');
    modalDialog.scrollTop = 0;
    focusNoScroll($('#modalClose'));
    if (history.replaceState) {
      try {
        history.replaceState(null, '', '#' + p.id);
      } catch (e) {}
    }
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    var scrollX = window.scrollX || window.pageXOffset || 0;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    modal.hidden = true;
    currentProject = null;
    document.body.classList.remove('is-locked');
    if (modalBody) modalBody.innerHTML = '';
    if (history.replaceState && location.hash) {
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch (e) {}
    }
    if (lastFocus && document.contains(lastFocus)) {
      focusNoScroll(lastFocus);
    }
    lastFocus = null;
    if ((window.scrollX || window.pageXOffset || 0) !== scrollX || (window.scrollY || window.pageYOffset || 0) !== scrollY) {
      try {
        window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
      } catch (e) {
        window.scrollTo(scrollX, scrollY);
      }
    }
  }

  /* ------------------------------------------------------------- toast ---- */

  function toast(message) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }

  function copyText(value, successKey, failKey) {
    var done = function () { toast(t(successKey)); };
    var fail = function () { toast(t(failKey)); };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done, function () { legacyCopy(value, done, fail); });
      return;
    }
    legacyCopy(value, done, fail);
  }

  function legacyCopy(value, done, fail) {
    try {
      var ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      ok ? done() : fail();
    } catch (e) {
      fail();
    }
  }

  /* ------------------------------------------------- contact modal ---- */

  var qcm = $('#qcm');
  var qcmDialog = $('#qcmDialog');
  var qcmLastFocus = null;

  function openContact() {
    if (!qcm || !qcmDialog) return;
    if (qcm.hidden) {
      qcmLastFocus = document.activeElement;
    }
    qcm.hidden = false;
    document.body.classList.add('is-locked');
    focusNoScroll(qcmDialog);
  }

  function closeContact() {
    if (!qcm || qcm.hidden) return;
    var scrollX = window.scrollX || window.pageXOffset || 0;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    qcm.hidden = true;
    document.body.classList.remove('is-locked');
    if (qcmLastFocus && document.contains(qcmLastFocus)) {
      focusNoScroll(qcmLastFocus);
    }
    qcmLastFocus = null;
    if ((window.scrollX || window.pageXOffset || 0) !== scrollX || (window.scrollY || window.pageYOffset || 0) !== scrollY) {
      try {
        window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
      } catch (e) {
        window.scrollTo(scrollX, scrollY);
      }
    }
  }

  /* ------------------------------------------------------------ reveals ---- */

  var observer = null;

  function observeReveal(el) {
    if (!('IntersectionObserver' in window)) {
      el.classList.add('in');
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    }
    observer.observe(el);
  }

  /* -------------------------------------------------------------- boot ---- */

  function closeDrawer() {
    var burger = $('#burger');
    var drawer = $('#drawer');
    if (burger && drawer && !drawer.hidden) {
      burger.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    }
  }

  function init() {
    var stored = null;
    try { stored = localStorage.getItem(LS_KEY); } catch (e) {}
    var param = null;
    try { param = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    var initial = (param === 'ar' || param === 'en')
      ? param
      : (stored === 'ar' || stored === 'en' ? stored : 'en');

    $$('.js-lang').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var opt = e.target.closest('[data-lang]');
        setLang(opt ? opt.getAttribute('data-lang') : (lang === 'en' ? 'ar' : 'en'));
      });
    });

    var search = $('#search');
    if (search) {
      search.addEventListener('input', function () {
        query = search.value.trim();
        renderProjects();
      });
    }

    var copyBtn = $('#copyEmail');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(EMAIL, 'toast.copied', 'toast.failed');
      });
    }

    var copyMail = $('.js-copy-mail');
    if (copyMail) {
      copyMail.addEventListener('click', function () {
        copyText(EMAIL, 'toast.copied', 'toast.failed');
      });
    }


    /* quick contact modal */
    $$('.js-contact').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        closeDrawer();
        openContact();
      });
    });

    /* modal & contact modal: delegated close handlers on document */
    document.addEventListener('click', function (e) {
      if (modal && !modal.hidden) {
        if (e.target === modal || e.target.closest('#modalClose, #modal [data-close]')) {
          e.preventDefault();
          closeModal();
          return;
        }
      }
      if (qcm && !qcm.hidden) {
        if (e.target === qcm || e.target.closest('#qcmClose, #qcm [data-qcm-close]')) {
          e.preventDefault();
          closeContact();
        }
      }
    });

    var qcmGo = $('.qcm__go');
    if (qcmGo) {
      qcmGo.addEventListener('click', function (e) {
        e.preventDefault();
        closeContact();
        var section = $('#contact');
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (qcm && !qcm.hidden) closeContact();
        else if (modal && !modal.hidden) closeModal();
        closeDrawer();
      }
    });

    /* keep focus inside an open dialog */
    document.addEventListener('focusin', function (e) {
      if (qcm && !qcm.hidden && !qcm.contains(e.target)) {
        focusNoScroll(qcmDialog);
      } else if (modal && !modal.hidden && !modal.contains(e.target)) {
        focusNoScroll(modalDialog);
      }
    });

    var burger = $('#burger');
    var drawer = $('#drawer');
    if (burger && drawer) {
      burger.addEventListener('click', function () {
        var open = burger.getAttribute('aria-expanded') === 'true';
        burger.setAttribute('aria-expanded', open ? 'false' : 'true');
        drawer.hidden = open;
      });
      $$('a', drawer).forEach(function (a) {
        a.addEventListener('click', closeDrawer);
      });
    }

    var nav = $('#nav');
    var onScroll = function () {
      if (!nav) return;
      nav.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    $$('.reveal').forEach(observeReveal);

    /* safety net: if the observer never reports (old browser, odd embed),
       reveal everything rather than leaving the page blank */
    setTimeout(function () {
      $$('.reveal:not(.in)').forEach(function (el) { el.classList.add('in'); });
    }, 1400);

    setLang(initial, false);

    var openFromHash = function () {
      var hash = (location.hash || '').replace('#', '');
      if (hash && activeProjects.some(function (p) { return p.id === hash; })) {
        openProject(hash);
      } else if (!hash && modal && !modal.hidden) {
        closeModal();
      }
    };
    window.addEventListener('hashchange', openFromHash);

    if (typeof fetch === 'function') {
      fetch('./data/projects.json', { cache: 'no-store' })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (json) {
          var loaded = normalizeProjects(json);
          if (loaded.length || Array.isArray(json)) {
            activeProjects = loaded;
            renderFilters();
            renderProjects();
            if (currentProject) {
              var refreshed = activeProjects.filter(function (x) { return x.id === currentProject.id; })[0];
              if (refreshed) {
                currentProject = refreshed;
                renderModal(refreshed, currentImage);
              }
            }
          }
          openFromHash();
        })
        .catch(function () {
          openFromHash();
        });
    } else {
      openFromHash();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
