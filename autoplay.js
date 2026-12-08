/* Autoplay for page videos: plays when a video is on screen, tries sound first, falls back to muted,
   and switches sound on at the first tap/click/key. A mute/unmute button is always shown. No tracking. */
(function () {
  if (window.__ap) return; window.__ap = 1;
  var seen = new WeakSet(), cur = null, gest = false, userMuted = false, io = null;
  var AR = /^ar/i.test(document.documentElement.lang || 'ar');
  function label(v) { return v.muted ? (AR ? '🔇 تشغيل الصوت' : '🔇 Sound on') : (AR ? '🔊 كتم الصوت' : '🔊 Mute'); }
  function mkBtn(v) {
    var p = v.parentNode; if (!p) return;
    try { if (getComputedStyle(p).position === 'static') p.style.position = 'relative'; } catch (e) { }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ap-btn';
    b.style.cssText = 'position:absolute;z-index:6;left:10px;top:10px;padding:8px 14px;border:0;border-radius:999px;background:rgba(0,0,0,.65);color:#fff;font:700 15px system-ui,Tahoma,sans-serif;cursor:pointer;min-height:40px';
    b.textContent = label(v);
    b.addEventListener('click', function (e) { e.stopPropagation(); v.muted = !v.muted; userMuted = v.muted; if (!v.muted && v.paused) { try { v.play(); } catch (x) { } } sync(v); });
    p.appendChild(b); v._apb = b;
    v.addEventListener('volumechange', function () { sync(v); });
  }
  function halt(v) { try { if (!v.paused) { v._byUs = true; v.pause(); } } catch (e) { } }
  function sync(v) { if (v._apb) v._apb.textContent = label(v); }
  function start(v) {
    if (v._user) return;
    if (cur && cur !== v) { halt(cur); }
    cur = v;
    try { v.playsInline = true; v.setAttribute('playsinline', ''); if (v.preload !== 'auto') v.preload = 'auto'; } catch (e) { }
    v.muted = userMuted ? true : !gest ? false : false;
    var pr = v.play();
    if (pr && pr.catch) pr.catch(function () { v.muted = true; sync(v); var p2 = v.play(); if (p2 && p2.catch) p2.catch(function () { }); });
    sync(v);
  }
  function stop(v) { if (cur === v) cur = null; halt(v); }
  function add(v) {
    if (seen.has(v) || v.hasAttribute('data-noauto')) return; seen.add(v);
    mkBtn(v);
    v.addEventListener('pause', function () { if (v._byUs) { v._byUs = false; return; } if (!v.ended) v._user = true; });
    v.addEventListener('ended', function () { var all = [].slice.call(document.querySelectorAll('video')).filter(function (x) { return x.offsetParent !== null && !x.hasAttribute('data-noauto'); }), i = all.indexOf(v), n = all[i + 1]; if (n) { try { n.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function () { if (n.paused) { n._byUs = false; n.play().catch(function () { }); } }, 900); } catch (e) { } } });
    v.addEventListener('play', function () { if (cur && cur !== v && !cur.paused) { halt(cur); } cur = v; });
    if (io) io.observe(v);
  }
  function scan() { var l = document.getElementsByTagName('video'); for (var i = 0; i < l.length; i++) add(l[i]); }
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && e.intersectionRatio >= 0.5) start(e.target); else if (!e.isIntersecting || e.intersectionRatio < 0.2) stop(e.target); });
    }, { threshold: [0, 0.2, 0.5, 0.8] });
  }
  function onGesture() {
    if (gest) return; gest = true;
    if (cur && cur.muted && !userMuted) { cur.muted = false; sync(cur); if (cur.paused && !cur._user) { try { cur.play(); } catch (e) { } } }
    ['pointerup', 'touchend', 'click', 'keydown'].forEach(function (n) { window.removeEventListener(n, onGesture, true); });
  }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(function (n) { window.addEventListener(n, onGesture, true); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && cur) { halt(cur); } });
  scan(); try { new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) { }
})();
