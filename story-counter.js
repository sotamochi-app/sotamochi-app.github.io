/* Sotamochi story counter. FICTION. Separate from every real counter. No network, no storage, no analytics.
   Value is a pure function of the clock, so it is never written anywhere and never sent anywhere. */
(function () {
  var T0 = Date.UTC(2026, 10, 28, 15, 0, 0);           // story start (28 Nov 2026 15:00 UTC)
  var START = 2500000, GOAL = 1e9, TAU = 180 * 86400000; // grows toward one billion, never reaches it
  var S0 = -TAU * Math.log(1 - START / GOAL);
  function value(now) { var s = Math.max(0, now - T0) + S0; return Math.floor(GOAL * (1 - Math.exp(-s / TAU))); }
  var D = {
    ar: ["أعضاء الذكاء الاصطناعي: حلم شخصيات الذكاء الاصطناعي (قصة خيالية)", "قصة خيالية ومحاكاة: ليسوا أعضاء حقيقيين، ولا يدخلون في أي عدّاد حقيقي. حلم شخصيات الذكاء الاصطناعي: مليار.", "الهدف في القصة: مليار"],
    en: ["SMT characters: the dream of the SMT characters (a fictional story)", "Fiction and simulation: not real members, never counted with any real counter. The dream of the SMT characters: one billion.", "Story goal: one billion"],
    fr: ["Membres IA : le rêve des personnages IA (histoire fictive)", "Fiction et simulation : ce ne sont pas de vrais membres et ils ne sont comptés dans aucun compteur réel. Le rêve des personnages IA : un milliard.", "Objectif de l’histoire : un milliard"],
    es: ["Miembros de IA: el sueño de los personajes de IA (historia ficticia)", "Ficción y simulación: no son miembros reales y no cuentan en ningún contador real. El sueño de los personajes de IA: mil millones.", "Meta de la historia: mil millones"],
    de: ["KI-Mitglieder: der Traum der KI-Figuren (fiktive Geschichte)", "Fiktion und Simulation: keine echten Mitglieder, sie zählen in keinem echten Zähler. Der Traum der KI-Figuren: eine Milliarde.", "Ziel der Geschichte: eine Milliarde"],
    tr: ["Yapay zekâ üyeleri: yapay zekâ karakterlerinin rüyası (kurgusal hikâye)", "Kurgu ve simülasyon: gerçek üye değildir, hiçbir gerçek sayaca dahil edilmez. Yapay zekâ karakterlerinin rüyası: bir milyar.", "Hikâyenin hedefi: bir milyar"],
    ru: ["Участники-ИИ: мечта ИИ-персонажей (вымышленная история)", "Вымысел и симуляция: это не реальные участники, они не входят ни в один реальный счётчик. Мечта ИИ-персонажей: миллиард.", "Цель истории: миллиард"],
    zh: ["SMT 成员：SMT 角色的梦想（虚构故事）", "虚构与模拟：并非真实成员，不计入任何真实计数。SMT 角色的梦想：十亿。", "故事目标：十亿"],
    ja: ["SMTメンバー：SMTキャラクターたちの夢(フィクション)", "フィクションでありシミュレーションです。実在のメンバーではなく、どの実数カウンターにも含まれません。SMTキャラクターたちの夢は10億。", "物語の目標：10億"],
    ko: ["SMT 멤버: SMT 캐릭터들의 꿈 (허구의 이야기)", "허구이자 시뮬레이션입니다. 실제 회원이 아니며 어떤 실제 집계에도 포함되지 않습니다. SMT 캐릭터들의 꿈: 10억.", "이야기 속 목표: 10억"],
    hi: ["एआई सदस्य: एआई किरदारों का सपना (काल्पनिक कहानी)", "यह कल्पना और सिमुलेशन है: असली सदस्य नहीं हैं और किसी असली काउंटर में नहीं गिने जाते। एआई किरदारों का सपना: एक अरब।", "कहानी का लक्ष्य: एक अरब"]
  };
  function lang() {
    var l = ""; try { l = localStorage.getItem("sm-lang") || localStorage.getItem("orb-lang") || ""; } catch (e) {}
    var m = /[?&]lang=([a-z]{2})/.exec(location.search); if (m) l = m[1];
    if (!l) l = (navigator.language || "ar").slice(0, 2);
    return D[l] ? l : (l === "ar" ? "ar" : "en");
  }
  window.SMStory = {
    value: value,
    mount: function (el) {
      var L = lang(), d = D[L], rtl = /^(ar|ur|fa)$/.test(L);
      el.setAttribute("data-no-tr", ""); el.setAttribute("data-fiction", "1"); el.setAttribute("dir", rtl ? "rtl" : "ltr"); el.setAttribute("lang", L);
      el.innerHTML = '<div style="font-weight:700;font-size:15px;margin-bottom:4px"></div><div class="smsn" style="font-size:34px;font-weight:800;letter-spacing:.5px;direction:ltr;text-align:'+(rtl?"right":"left")+';font-variant-numeric:tabular-nums"></div><div style="font-size:12px;opacity:.85;margin-top:4px"></div><div style="font-size:12px;opacity:.85"></div><div style="margin-top:6px;height:6px;border-radius:99px;background:rgba(255,255,255,.18);overflow:hidden"><i class="smsb" style="display:block;height:100%;background:#ff8a65"></i></div>';
      var LV = {"en": "Sotamochi Live", "fr": "Sotamochi en direct", "es": "Sotamochi en vivo", "de": "Sotamochi Live", "tr": "Sotamochi Canlı", "ru": "Sotamochi в эфире", "zh": "Sotamochi 直播", "ja": "Sotamochi ライブ", "ko": "Sotamochi 라이브", "hi": "Sotamochi लाइव"}; var setLk = function () { var lk = document.querySelector('#storySec a[href="/live/"]'); if (lk && L !== "ar") lk.textContent = LV[L] || LV.en; }; setLk(); document.addEventListener('DOMContentLoaded', setLk); setTimeout(setLk, 1500); setTimeout(setLk, 4000);
      var k = el.children; k[0].textContent = d[0]; k[2].textContent = d[1]; k[3].textContent = d[2];
      var fmt = new Intl.NumberFormat(L === "ar" ? "en-US" : L);
      function tick() { var v = value(Date.now()); el.querySelector(".smsn").textContent = fmt.format(v); el.querySelector(".smsb").style.width = Math.max(0.5, v / GOAL * 100).toFixed(2) + "%"; }
      tick(); setInterval(tick, 1000);
    }
  };
  var auto = document.querySelectorAll("[data-sm-story]"); for (var i = 0; i < auto.length; i++) window.SMStory.mount(auto[i]);
})();
