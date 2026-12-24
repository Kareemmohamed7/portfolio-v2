/* Kareem Mohamed — portfolio. vanilla js, no dependencies. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header clock (Cairo) ---------- */
  var clock = document.querySelector('[data-clock]');
  if (clock) {
    var tick = function () {
      var t = new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: false });
      clock.textContent = 'Cairo ' + t;
    };
    tick(); setInterval(tick, 15000);
  }

  /* ---------- drawer ---------- */
  var burger = document.querySelector('[data-burger]');
  var drawer = document.querySelector('[data-drawer]');
  var scrim = document.querySelector('[data-scrim]');
  var closeBtn = document.querySelector('[data-drawer-close]');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('on', open);
    if (scrim) scrim.classList.toggle('on', open);
    document.body.classList.toggle('lock', open);
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (scrim) scrim.addEventListener('click', function () { setDrawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });
  if (drawer) drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });

  /* ---------- reveal on scroll ---------- */
  var revealables = [].slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- copy email ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-copy');
      var done = function () { var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(val).then(done, done); }
      else { var ta = document.createElement('textarea'); ta.value = val; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(); }
    });
  });

  /* ---------- contact form ---------- */
  var form = document.querySelector('[data-contact-form]');
  /* FormSubmit endpoint. Swap this one string for the random alias once his address is confirmed. */
  var FS_ENDPOINT = 'https://formsubmit.co/ajax/kareemmoohamedd@gmail.com';
  if (form) {
    var budget = '';
    form.querySelectorAll('[data-budget]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        form.querySelectorAll('[data-budget]').forEach(function (c) { c.classList.remove('on'); });
        chip.classList.add('on'); budget = chip.getAttribute('data-budget');
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('[data-status]');
      var data = new FormData(form);
      data.append('budget', budget || 'not set');
      data.append('_subject', 'Portfolio enquiry from ' + (data.get('name') || 'the site'));
      status.className = 'form-note'; status.textContent = 'sending…';
      fetch(FS_ENDPOINT, {
        method: 'POST', headers: { Accept: 'application/json' }, body: data
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (String(res && res.success) !== 'true') { throw new Error((res && res.message) || 'not accepted'); }
        form.reset(); budget = '';
        form.querySelectorAll('[data-budget]').forEach(function (c) { c.classList.remove('on'); });
        status.className = 'form-ok';
        status.textContent = 'Sent. I reply within a day, usually with questions before a price.';
      }).catch(function () {
        status.className = 'form-note';
        status.innerHTML = 'Could not send from the page. Email me at <a href="mailto:kareemmoohamedd@gmail.com" style="color:#CCF25C">kareemmoohamedd@gmail.com</a>.';
      });
    });
  }

  /* ---------- hero: typed intro + collaborator cursors ---------- */
  var stage = document.querySelector('[data-stage]');
  var typedEl = document.querySelector('[data-typed]');
  var TEXT = typedEl ? typedEl.getAttribute('data-text') || '' : '';

  function typeIntro(done) {
    if (!typedEl) return;
    if (reduce) { typedEl.textContent = TEXT; if (done) done(); return; }
    var i = 0;
    (function step() {
      typedEl.textContent = TEXT.slice(0, i);
      i++;
      if (i <= TEXT.length) {
        var ch = TEXT.charAt(i - 1);
        setTimeout(step, ch === '.' || ch === ',' ? 120 : 22 + Math.random() * 26);
      } else { if (done) done(); if (typeof cursors !== 'undefined' && typeof placeAll === 'function') placeAll(); }
    })();
  }

  if (!stage) { typeIntro(); return; }

  var PEOPLE = [
    { name: 'Leo',  color: '#5FD3C6', x: 0.08, y: 0.24 },
    { name: 'Eli',  color: '#E7C68A', x: 0.86, y: 0.18 },
    { name: 'Theo', color: '#CCF25C', x: 0.18, y: 0.82 },
    { name: 'Ines', color: '#F06A8A', x: 0.72, y: 0.86 },
    { name: 'Nika', color: '#F06A8A', x: 0.62, y: 0.34 },
    { name: 'Juno', color: '#5FD3C6', x: 0.44, y: 0.12 },
    { name: 'Sara', color: '#CCF25C', x: 0.9,  y: 0.62 },
    { name: 'You',  color: '#CCF25C', x: 0.5,  y: 0.94 }
  ];
  var ARROW = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 2l6.4 14 2.2-5.6 5.6-2.2L2 2z" fill="COL" stroke="#07080A" stroke-width="1"/></svg>';

  var narrow = window.innerWidth < 760;
  if (narrow) {
    var anchors = { Leo: [0.02, 0.02], Juno: [0.62, 0.015], Sara: [0.84, 0.58], You: [0.05, 0.70] };
    PEOPLE.forEach(function (p) { if (anchors[p.name]) { p.x = anchors[p.name][0]; p.y = anchors[p.name][1]; } });
  }
  var PEOPLE = narrow ? PEOPLE.filter(function (p) { return ['Leo', 'Juno', 'Sara', 'You'].indexOf(p.name) > -1; }) : PEOPLE;
  var cursors = PEOPLE.map(function (p) {
    var el = document.createElement('div');
    el.className = 'cur';
    el.innerHTML = ARROW.replace('COL', p.color) + '<span class="tag" style="background:' + p.color + '">' + p.name + '</span>';
    stage.appendChild(el);
    return { el: el, p: p, x: p.x, y: p.y };
  });

  // zones the cursors must stay out of: the copy block and the portrait
  function keepOut() {
    var r = stage.getBoundingClientRect();
    var out = [];
    ['.hero-copy', '.portrait-wrap', '.hero-cta'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var b = el.getBoundingClientRect();
      if (!b.width) return;
      out.push({ x: b.left - r.left - 10, y: b.top - r.top - 8, w: b.width + 20, h: b.height + 16 });
    });
    return out;
  }
  function place(c) {
    var r = stage.getBoundingClientRect();
    var w = c.el.offsetWidth || 90, h = c.el.offsetHeight || 26;
    var x = Math.min(Math.max(c.x * r.width, 6), Math.max(r.width - w - 6, 6));
    var y = Math.min(Math.max(c.y * r.height, 6), Math.max(r.height - h - 6, 6));
    var zones = keepOut();
    for (var i = 0; i < zones.length; i++) {
      var z = zones[i];
      var hit = !(x + w < z.x || x > z.x + z.w || y + h < z.y || y > z.y + z.h);
      if (!hit) continue;
      var up = Math.abs(z.y - (y + h)), down = Math.abs((z.y + z.h) - y);
      var left = Math.abs(z.x - (x + w)), right = Math.abs((z.x + z.w) - x);
      var m = Math.min(up, down, left, right);
      if (m === up) y = z.y - h - 4;
      else if (m === down) y = z.y + z.h + 4;
      else if (m === left) x = z.x - w - 4;
      else x = z.x + z.w + 4;
      x = Math.min(Math.max(x, 6), Math.max(r.width - w - 6, 6));
      y = Math.min(Math.max(y, 6), Math.max(r.height - h - 6, 6));
    }
    c.el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
  }
  function placeAll() { cursors.forEach(place); }
  placeAll();
  window.addEventListener('resize', placeAll);
  window.addEventListener('load', placeAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeAll);
  setTimeout(placeAll, 2200);

  if (!reduce) {
    // Sara underlines the headline word while the intro types
    var sara = cursors.find(function (c) { return c.p.name === 'Sara'; });
    var ines = cursors.find(function (c) { return c.p.name === 'Ines'; });
    var om = cursors.find(function (c) { return c.p.name === 'Leo'; });
    var note = document.querySelector('[data-live-note]');

    function drift() {
      cursors.forEach(function (c) {
        var amp = narrow ? 0.08 : 0.22;
        c.x = Math.min(0.94, Math.max(0.03, c.x + (Math.random() - 0.5) * amp));
        c.y = Math.min(0.94, Math.max(0.02, c.y + (Math.random() - 0.5) * (amp + 0.02)));
      });
      placeAll();
      setTimeout(drift, 2200 + Math.random() * 1600);
    }
    setTimeout(drift, 1400);

    if (om) { om.el.classList.add('typing'); setTimeout(function () { om.el.classList.remove('typing'); }, 3200); }
    if (sara) {
      setTimeout(function () { sara.x = 0.56; sara.y = 0.3; place(sara); }, 1500);
      setTimeout(function () { if (note) note.textContent = 'sara · reading'; }, 2100);
    }
    if (ines) {
      setTimeout(function () { ines.x = 0.3; ines.y = 0.5; place(ines); }, 2600);
    }
    setTimeout(typeIntro, 1500);
  } else {
    typeIntro();
  }
})();
