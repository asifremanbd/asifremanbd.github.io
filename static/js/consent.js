// Google Analytics and Microsoft Clarity load only after the visitor accepts. Choice is kept in localStorage.
(function () {
  var ID = 'G-R4K7LJT2FJ', CLARITY = 'zz22eh9v2w', KEY = 'reman-consent-2', OLD = 'reman-consent', loaded = false, box;
  if (!/(^|\.)asifreman\.com$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  // An earlier "yes" covered Google Analytics only, so it is asked again. An earlier "no" stands.
  function get() {
    try { return localStorage.getItem(KEY) || (localStorage.getItem(OLD) === 'no' ? 'no' : null); }
    catch (e) { return null; }
  }
  // Clarity events show where visitors get to: section views, pricing, booking and the form.
  function mark(name) { window.clarity('event', name); }
  function track() {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.clarity.ms/tag/' + CLARITY;
    document.head.appendChild(s);
    if ('IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (list) {
        list.forEach(function (x) {
          if (!x.isIntersecting) return;
          seen.unobserve(x.target); mark('view_' + x.target.id);
        });
      }, { rootMargin: '0px 0px -40% 0px' });
      ['services', 'clients', 'reviews', 'how', 'who', 'book', 'articles', 'cust', 'cov'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) seen.observe(el);
      });
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest('a[href$="/pricing/"]')) mark('pricing_open');
      else if (e.target.closest('a[href$="#book"]')) mark('book_click');
    }, true);
    var meet = document.getElementById('meet') || document.getElementById('fm'), started = false;
    if (meet) {
      meet.addEventListener('focusin', function (e) {
        if (!started && e.target.matches('input, textarea')) { started = true; mark('form_start'); }
      });
      meet.addEventListener('submit', function () { mark('form_submit'); });
    }
  }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    gtag('js', new Date()); gtag('config', ID);
    track();
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^(_ga|_clck|_clsk)/.test(n)) ['', '; domain=.asifreman.com'].forEach(function (d) {
        document.cookie = n + '=; max-age=0; path=/' + d;
      });
    });
    if (loaded) { window.clarity('consent', false); location.reload(); }
  }
  function close() { if (box) { box.remove(); box = null; } }
  function ask() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = '<p>May we use Google Analytics and Microsoft Clarity cookies to see which pages are useful and how they are used, including anonymised visit replays?</p>' +
      '<div><button type="button" data-v="yes">Accept</button><button type="button" data-v="no">Decline</button></div>';
    box.addEventListener('click', function (e) {
      var v = e.target.getAttribute('data-v');
      if (!v) return;
      set(v); close(); v === 'yes' ? load() : stop();
    });
    document.body.appendChild(box);
  }
  var c = get();
  if (c === 'yes') load(); else if (c !== 'no') ask();
  var link = document.querySelector('[data-consent]');
  if (link) { link.hidden = false; link.addEventListener('click', ask); }
  var form = document.getElementById('meet');
  if (form) form.addEventListener('submit', function () {
    if (loaded && get() === 'yes') gtag('event', 'generate_lead', { transport_type: 'beacon' });
  });
})();
