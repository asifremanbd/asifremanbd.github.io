// Google Analytics loads only after the visitor accepts. Choice is kept in localStorage.
(function () {
  var ID = 'G-R4K7LJT2FJ', KEY = 'reman-consent', loaded = false, box;
  if (!/(^|\.)reman\.dev$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    gtag('js', new Date()); gtag('config', ID);
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) ['', '; domain=.reman.dev'].forEach(function (d) {
        document.cookie = n + '=; max-age=0; path=/' + d;
      });
    });
  }
  function close() { if (box) { box.remove(); box = null; } }
  function ask() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = '<p>May we use Google Analytics cookies to see which pages are useful?</p>' +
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
