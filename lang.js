(function () {
  var saved = null;
  try { saved = localStorage.getItem('hp-lang'); } catch (e) {}
  var lang = saved || ((navigator.language || 'en').slice(0, 2) === 'tr' ? 'tr' : 'en');
  function set(l) {
    document.documentElement.setAttribute('data-lang', l);
    document.documentElement.lang = l;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.set === l)); });
    try { localStorage.setItem('hp-lang', l); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.set); }); });
    set(lang);
  });
  document.documentElement.setAttribute('data-lang', lang);
})();
