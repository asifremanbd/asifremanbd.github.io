(function () {
  var box = document.getElementById('reviews');
  if (!box) return;
  var dlg = box.querySelector('.rv-full'), body = dlg.querySelector('div'), btn = box.querySelector('.rv-pause');
  btn.addEventListener('click', function () {
    var p = box.classList.toggle('paused');
    btn.textContent = p ? 'Play' : 'Pause'; btn.setAttribute('aria-pressed', p);
  });
  box.addEventListener('click', function (e) {
    var card = e.target.closest('.rv-card');
    if (!card) return;
    body.innerHTML = card.innerHTML;
    var img = body.querySelector('img');
    if (img) img.hidden = false;
    dlg.showModal();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.rv-close')) dlg.close(); });
})();
