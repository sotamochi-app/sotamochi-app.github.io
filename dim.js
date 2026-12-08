/* Sotamochi Dimension section: decorative art only, no numbers. Concept design, AI-assisted. */
(function () {
  'use strict';
  if (window.__dimSec) return; window.__dimSec = 1;
  var L; try { L = (localStorage.getItem('orb-lang') || navigator.language || 'ar').slice(0, 2).toLowerCase(); } catch (e) { L = 'ar'; }
  var ar = L === 'ar';
  var T = ar ? { h: 'بُعد سوتاموتشي', p1: 'عالمك الصغير سوتاموتشي الذي يحمل لك الكثير', p2: 'ذكاء اصطناعي في كل مكان وزمان', tag: 'تصميم فني بمساعدة الذكاء الاصطناعي. النقاط فكرة فنية وليست أرقاماً.', n: ['كرة الترددات', 'موجة الأثير', 'شبكة الحضور'] }
    : { h: 'Sotamochi Dimension', p1: 'Your small world, Sotamochi, which carries a lot for you', p2: 'AI everywhere, at any time', tag: 'Concept art, AI-assisted. The dots are an idea, not statistics.', n: ['Frequency sphere', 'Ether wave', 'Presence mesh'] };
  var started = false;
  function build() {
    var host = document.getElementById('vidStrip') || document.getElementById('dimHost'); if (!host || document.getElementById('dimSec')) return false;
    var sec = document.createElement('div'); sec.id = 'dimSec'; sec.className = 'card'; sec.style.cssText = 'padding:0;overflow:hidden;background:#04140F;border:1px solid #0F9D8A;border-radius:16px;margin-bottom:12px';
    sec.dir = ar ? 'rtl' : 'ltr';
    sec.innerHTML = '<div style="position:relative;height:420px"><canvas style="width:100%;height:100%;display:block"></canvas><div style="position:absolute;top:18px;' + (ar ? 'right' : 'left') + ':18px;' + (ar ? 'left' : 'right') + ':18px;pointer-events:none;font-family:system-ui,Tahoma,sans-serif"><div style="color:#fff;font-size:30px;font-weight:800;line-height:1.4">' + T.h + '</div><div style="color:#7FD8CC;font-size:16px;margin-top:8px;line-height:1.6">' + T.p1 + '</div><div style="color:#7FD8CC;font-size:16px;line-height:1.6">' + T.p2 + '</div></div></div>'
      + '<div style="display:flex;gap:6px;padding:8px">' + ['A', 'B', 'C'].map(function (k, i) { return '<figure style="margin:0;flex:1;text-align:center"><img loading="lazy" src="' + (window.__dimBase || '/dim/') + k + '.png" alt="' + T.n[i] + '" style="width:100%;border-radius:8px;display:block"><figcaption style="color:#9fd3cb;font:12px system-ui,Tahoma,sans-serif;margin-top:3px">' + T.n[i] + '</figcaption></figure>'; }).join('') + '</div>'
      + '<div style="color:#4E7B74;font:12px system-ui,Tahoma,sans-serif;padding:0 12px 10px">' + T.tag + '</div>';
    host.insertBefore(sec, host.firstChild);
    var cv = sec.querySelector('canvas');
  var TEAL_HI = '#2EC4B0', TEAL_LO = '#0B6E63', CORAL = '#FF8A65';
  var cv, ctx, W, H, DPR, running = false, raf = 0;
  var stars = [], decoDots = [], liveDots = null, t0 = performance.now();

  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

  function init(canvas) {
    cv = canvas;
    
    ctx = cv.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    var r = rnd(11);
    stars = [];
    for (var i = 0; i < 260; i++) stars.push({ x: r(), y: r(), s: 0.4 + r() * 1.4, a: 0.15 + r() * 0.5 });
    decoDots = [];
    for (i = 0; i < 150; i++) {
      var la = Math.asin(Math.sin(-1.35 + r() * 2.7) * 0.95);
      decoDots.push({ lat: la, lon: r() * Math.PI * 2, r: 1.2 + r() * 2.6,
        c: r() < 0.1 ? CORAL : (r() < 0.25 ? '#FFFFFF' : TEAL_HI), p: r() * Math.PI * 2 });
    }
      }

  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function glowDot(x, y, r, col, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = a * 0.55; ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r * 3.4, 0, 7); ctx.fill();
    ctx.globalAlpha = a; ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.globalAlpha = a * 0.9; ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(x, y, r * 0.42, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    var t = (now - t0) / 1000, rot = t * 0.25, phase = t * 1.1;
    var cx = W / 2, cy = H * 0.52, R = H * 0.36;
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#04140F'); bg.addColorStop(1, '#0A2E29');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    var i, s;
    for (i = 0; i < stars.length; i++) {
      s = stars[i];
      ctx.globalAlpha = s.a * (0.7 + 0.3 * Math.sin(t * 1.3 + i));
      ctx.fillStyle = '#B4E6DE';
      ctx.fillRect(s.x * W, s.y * H, s.s, s.s);
    }
    ctx.globalAlpha = 1;
    var halo = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.5);
    halo.addColorStop(0, 'rgba(20,90,80,0.55)'); halo.addColorStop(1, 'rgba(20,90,80,0)');
    ctx.fillStyle = halo; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#092C28';
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    var fi, p0, p1, zm, seg;
    for (fi = -75; fi <= 75; fi += 15) {
      var la = fi * Math.PI / 180;
      for (seg = 0; seg < 120; seg++) {
        var th0 = seg / 120 * Math.PI * 2, th1 = (seg + 1) / 120 * Math.PI * 2;
        var rip0 = 1 + 0.05 * Math.sin(7 * th0 + phase + fi * 0.7);
        var rip1 = 1 + 0.05 * Math.sin(7 * th1 + phase + fi * 0.7);
        p0 = { x: cx + R * Math.cos(la) * Math.sin(th0 + rot) * rip0,
               y: cy - R * Math.sin(la) * (1 + 0.03 * Math.sin(5 * th0 + phase)),
               z: Math.cos(la) * Math.cos(th0 + rot) };
        p1 = { x: cx + R * Math.cos(la) * Math.sin(th1 + rot) * rip1,
               y: cy - R * Math.sin(la) * (1 + 0.03 * Math.sin(5 * th1 + phase)),
               z: Math.cos(la) * Math.cos(th1 + rot) };
        zm = (p0.z + p1.z) / 2;
        ctx.strokeStyle = zm > 0 ? TEAL_HI : TEAL_LO;
        ctx.globalAlpha = Math.min(0.95, 0.22 + 0.62 * Math.max(0, (zm + 0.35) / 1.35));
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    var dots = liveDots || decoDots;
    for (i = 0; i < dots.length; i++) {
      var d = dots[i], lat = d.lat, lon = d.lon + rot;
      var x = Math.cos(lat) * Math.sin(lon), z = Math.cos(lat) * Math.cos(lon);
      if (z < -0.05) continue;
      var front = Math.max(0.15, (z + 0.2) / 1.2);
      var pulse = 0.72 + 0.28 * Math.sin(phase * 2 + (d.p || i));
      glowDot(cx + R * x, cy - R * Math.sin(lat), (d.r || 2) * (0.6 + 0.7 * front) * (H / 540),
              d.c || TEAL_HI, front * pulse);
    }
    if (running) raf = requestAnimationFrame(frame);
  }


    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    init(cv);
    function go() { if (running) return; running = true; raf = requestAnimationFrame(frame); if (still) setTimeout(function () { running = false; }, 200); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es[0].isIntersecting ? go() : stop(); }, { threshold: 0.05 }).observe(sec); else go();
    return true;
  }
  var tries = 0; (function w() { if (!build() && tries++ < 40) setTimeout(w, 500); })();
})();
