/* Musique du menu : démarre quand la vidéo d'ouverture est finie (ou passée) */
(function () {
  var intro = document.getElementById('intro');
  var video = document.getElementById('v');
  var skip = document.getElementById('skip');
  var music = new Audio('audio/music.mp3');
  music.loop = true;
  music.volume = 0.6;
  music.preload = 'auto';

  var started = false;     // la musique doit jouer
  var wanted = false;      // l'intro est finie : on veut de la musique
  var unlocked = false;

  window.menezMusic = music;
  var btn = null;
  function showBtn() {
    if (btn || started) return;
    btn = document.createElement('button');
    btn.textContent = '🔊 Activer la musique';
    btn.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:50%;transform:translateX(-50%);z-index:20;padding:10px 18px;border-radius:24px;border:1px solid #8ef5d0;background:rgba(0,0,0,.75);color:#8ef5d0;font-size:14px';
    btn.onclick = function () { music.muted = false; tryPlay(); };
    document.body.appendChild(btn);
  }
  function hideBtn() { if (btn) { btn.remove(); btn = null; } }

  function tryPlay() {
    if (started) return;
    var p = music.play();
    if (p && p.then) {
      p.then(function () { started = true; hideBtn(); }).catch(showBtn);
    } else { started = true; }
  }

  function startMusic() {
    wanted = true;
    music.currentTime = 0;
    tryPlay();
  }

  // Au premier toucher/clic : débloque l'audio (iPhone/Safari) et lance la musique si l'intro est finie
  function onGesture() {
    if (!unlocked) {
      unlocked = true;
      if (!wanted) {
        music.muted = true;
        var p = music.play();
        var done = function () { if (!started) { music.pause(); music.currentTime = 0; } music.muted = false; };
        if (p && p.then) p.then(done).catch(function () { music.muted = false; }); else done();
      }
    }
    if (wanted) { music.muted = false; tryPlay(); }
  }
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, onGesture, { passive: true });
  });

  // Fin de l'intro : vidéo terminée, bouton "Passer", ou intro masquée
  if (video) video.addEventListener('ended', startMusic);
  if (skip) skip.addEventListener('click', startMusic);

  var seenAlready = intro && getComputedStyle(intro).display === 'none';
  if (!intro) {
    wanted = true;
  } else if (seenAlready) {
    // Intro déjà vue pendant cette visite : musique dès le premier toucher
    wanted = true;
  } else {
    new MutationObserver(function () {
      var cs = getComputedStyle(intro);
      if (!document.body.contains(intro) || intro.hidden || intro.classList.contains('off') || cs.display === 'none') startMusic();
    }).observe(intro, { attributes: true });
  }

  document.addEventListener('visibilitychange', function () {
    if (!started || window.menezHold) return;
    if (document.hidden) music.pause(); else music.play().catch(function () {});
  });
})();
