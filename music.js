(function () {
  var intro = document.getElementById('intro');
  var video = document.getElementById('v');
  var tap = document.getElementById('tap');
  var skip = document.getElementById('skip');
  var music = new Audio('audio/music.mp3');
  music.loop = true;
  music.volume = 0.6;
  music.preload = 'auto';
  var started = false, unlocked = false;

  // Débloque l'audio au clic sur "Entrer" (nécessaire sur iPhone/Safari)
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    music.muted = true;
    var p = music.play();
    if (p && p.then) p.then(function () { if (!started) { music.pause(); music.currentTime = 0; } music.muted = false; }).catch(function () { music.muted = false; });
  }

  function startMusic() {
    if (started) return;
    started = true;
    music.muted = false;
    music.currentTime = 0;
    var p = music.play();
    if (p && p.catch) p.catch(function () {
      // Si le navigateur bloque, on relance au premier toucher
      started = false;
      var retry = function () { document.removeEventListener('pointerdown', retry); startMusic(); };
      document.addEventListener('pointerdown', retry);
    });
  }

  if (tap) tap.addEventListener('click', unlock);
  if (video) video.addEventListener('ended', startMusic);
  if (skip) skip.addEventListener('click', function () { unlock(); startMusic(); });

  // Sécurité : dès que l'intro disparaît (cachée ou supprimée), on lance la musique
  if (intro) {
    new MutationObserver(function () {
      var gone = !document.body.contains(intro) || intro.hidden ||
        getComputedStyle(intro).display === 'none' ||
        getComputedStyle(intro).visibility === 'hidden' ||
        parseFloat(getComputedStyle(intro).opacity) === 0;
      if (gone) startMusic();
    }).observe(document.documentElement, { attributes: true, childList: true, subtree: true });
  } else {
    startMusic();
  }

  // Coupe le son quand l'onglet est en arrière-plan
  document.addEventListener('visibilitychange', function () {
    if (!started) return;
    document.hidden ? music.pause() : music.play().catch(function () {});
  });
})();
