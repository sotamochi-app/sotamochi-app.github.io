/* tv-ctl v5: on-screen controls for the Sotamochi TV frame (close, minimize, maximize, fullscreen, share, volume). CSS-only state changes: the player is never reloaded or moved in the DOM. */
(function(){
if(window.__tvctl)return;window.__tvctl=1;
var st=document.createElement("style");
st.textContent=
"#glTv .gl-frame .tvc{position:absolute;inset:0;z-index:30;pointer-events:none;direction:ltr;font-family:system-ui,Tahoma,Arial,sans-serif}"+
"#glTv .tvc button{pointer-events:auto;-webkit-appearance:none;appearance:none;border:0;margin:0;padding:0;width:36px;height:36px;min-width:36px;border-radius:50%;background:rgba(10,16,28,.72);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 1px 6px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent}"+
"#glTv .tvc button:hover,#glTv .tvc button:focus-visible{background:rgba(15,143,134,.95);outline:2px solid #fff;outline-offset:1px}"+
"#glTv .tvc svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}"+
"#glTv .tvc .top{position:absolute;top:6px;right:6px;display:flex;gap:6px}"+
"#glTv .tvc .mid{position:absolute;left:50%;bottom:52px;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:rgba(10,16,28,.72);border-radius:22px;padding:3px 8px 3px 3px;pointer-events:auto;box-shadow:0 1px 6px rgba(0,0,0,.45)}"+
"#glTv .tvc .mid button{box-shadow:none;background:transparent;width:34px;height:34px;min-width:34px}"+
"#glTv .tvc .mid input{pointer-events:auto;width:84px;height:24px;margin:0;accent-color:#2ec4b6;cursor:pointer}"+
"#glTv .tvc .vn{color:#fff;font:700 12px system-ui;min-width:26px;text-align:center}"+
"#glTv .tvc .share{position:absolute;top:48px;right:6px;display:none;flex-direction:column;gap:4px;background:rgba(10,16,28,.94);border-radius:12px;padding:6px;pointer-events:auto}"+
"#glTv .tvc .share.on{display:flex}"+
"#glTv .tvc .share a,#glTv .tvc .share button.t{display:block;width:auto;height:auto;border-radius:8px;padding:8px 12px;background:transparent;color:#fff;font:700 14px system-ui,Tahoma;text-decoration:none;text-align:left;white-space:nowrap;box-shadow:none}"+
"#glTv .tvc .share a:hover,#glTv .tvc .share button.t:hover{background:rgba(15,143,134,.95)}"+
"#glTv .tvc .toast{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:rgba(10,16,28,.9);color:#fff;border-radius:14px;padding:6px 12px;font:700 13px system-ui,Tahoma;display:none;pointer-events:none;white-space:nowrap}"+
"#glTv .tvc .toast.on{display:block}"+
"#glTv .gl-frame.tvmax{position:fixed!important;inset:10px!important;width:auto!important;height:auto!important;max-width:none!important;aspect-ratio:auto!important;margin:0!important;z-index:2147483000!important;border-radius:12px!important;box-shadow:0 0 0 100vmax rgba(0,0,0,.82)}"+
"#glTv .gl-frame.tvmin{position:fixed!important;right:10px;top:64px;left:auto!important;bottom:auto!important;width:min(210px,56vw)!important;height:auto!important;aspect-ratio:16/9!important;margin:0!important;z-index:2147483000!important;box-shadow:0 4px 18px rgba(0,0,0,.6)}"+
"#glTv .gl-frame.tvmin .tvc .mid,#glTv .gl-frame.tvmin .tvc .bFs,#glTv .gl-frame.tvmin .tvc .bMin,#glTv .gl-frame.tvmin .tvc .bMax,#glTv .gl-frame.tvmin .tvc .bSh{display:none}"+
"#glTv .gl-frame.tvmin .tvc button{width:30px;height:30px;min-width:30px}"+
"#glTv .gl-frame.tvmax .tvc .bMax,#glTv .gl-frame.tvmin .tvc .bRes{display:inline-flex}"+
"#glTv .gl-frame .tvc .bRes{display:none}"+
"#glTv .gl-frame.tvmax .tvc .bRes{display:inline-flex}"+
"#glTv .gl-frame.tvmax .tvc .bMax{display:none}"+
"#glTv .gl-frame:fullscreen,#glTv .gl-frame:-webkit-full-screen{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;margin:0!important}"+
"#glTv .gl-frame.tvx{display:none!important}"+
"#glTv .gl-frame.tvsoon .tvc{display:block}"+
"#glTv .tv-reopen{display:none;margin:8px auto 0;padding:12px 18px;border:0;border-radius:12px;background:#0f8f86;color:#fff;font:800 15px system-ui,Tahoma;cursor:pointer}"+
"#glTv .tv-reopen.on{display:block}"+
"#glTv .tv-reopen::before,#glTv .tvc .toast::before,#glTv .tvc .share button.t::before{content:attr(data-t)}"+
"#glTv .gl-frame.v,#glTv .gl-frame.tvfill{container-type:size}"+
"#glTv .gl-frame.v iframe#glFrame{inset:auto!important;left:50%!important;top:var(--tvp,50%)!important;width:max(100cqw,56.25cqh)!important;height:auto!important;aspect-ratio:9/16!important;transform:translate(-50%,calc(var(--tvp,50%) * -1))!important}"+
"#glTv .gl-frame video.glrv{object-fit:cover!important;object-position:50% var(--tvp,50%)!important}"+
"@media(max-width:760px) and (orientation:portrait){#glTv .gl-frame.v:not(.tvmax):not(.tvmin):not(:fullscreen):not(:-webkit-full-screen){aspect-ratio:9/16!important;width:100%!important;border-radius:0!important}#glTv .gl-frame.v:not(.tvmax):not(.tvmin) .glbd{display:none}}"+
"#glTv .tvc .pan{position:absolute;left:6px;top:50%;transform:translateY(-50%);display:none;flex-direction:column;gap:6px}"+
"#glTv .gl-frame.tvfill .tvc .pan{display:flex}"+
"#glTv .tvc .bFill{display:none}"+
"#glTv .gl-frame.canfill .tvc .bFill{display:none!important}"+
"#glTv .gl-frame.tvfill .tvc .bFill{background:rgba(15,143,134,.95)}"+
"#glTv .gl-frame.tvmin .tvc .bFill,#glTv .gl-frame.tvmin .tvc .pan{display:none}"+
"#glTv .gl-frame video{object-fit:cover!important;width:100%!important;height:100%!important}"+
"#glTv .gl-frame .tvtal{position:absolute;inset:0;z-index:20;border:0;width:100%;height:100%;background:#fff}"+
"#glTv .gl-frame.tvtalk{height:520px!important;aspect-ratio:auto!important}"+
"#glTv .gl-frame.tvmin .tvc .bCast{display:none}"+
"#glTv .gl-frame.tvtalk .tvc .mid{display:none!important}"+
"@media (max-width:420px){#glTv .tvc .mid input{width:64px}}";
document.head.appendChild(st);
var I={
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 min:'<svg viewBox="0 0 24 24"><path d="M5 19h14"/></svg>',
 max:'<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="1"/></svg>',
 res:'<svg viewBox="0 0 24 24"><rect x="4" y="8" width="12" height="12" rx="1"/><path d="M8 8V4h12v12h-4"/></svg>',
 fs:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
 sh:'<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M8 11l8-4M8 13l8 4"/></svg>',
 vol:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>',
 mute:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',
 cast:'<svg viewBox="0 0 24 24"><path d="M3 8V6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2h-6"/><path d="M3 12a8 8 0 018 8M3 16a4 4 0 014 4M3 20h.01"/></svg>',
 fill:'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="1"/><path d="M7 10l-2 2 2 2M17 10l2 2-2 2"/></svg>',
 pu:'<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',
 pd:'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
 dn:'<svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12"/></svg>'};
var fr,tvc,ph,vol=70,muted=true,touched=false,els={};
var T={
ar:{share:"مشاركة القناة",fs:"ملء الشاشة",cast:"عرض على التلفزيون",max:"تكبير",res:"استعادة الحجم",min:"تصغير",fill:"ملء الشاشة بالقص",x:"إغلاق",pu:"إظهار الجزء الأعلى",pd:"إظهار الجزء الأسفل",mute:"كتم الصوت",unmute:"تشغيل الصوت",dn:"خفض الصوت",up:"رفع الصوت",vol:"مستوى الصوت",copy:"نسخ الرابط",reopen:"فتح التلفزيون",copied:"تم نسخ الرابط",castfb:"افتح الرابط على التلفزيون أو شاركه",fillon:"ملء الشاشة: يُقصّ أعلى الصورة وأسفلها. استخدم الأسهم للتحريك",filloff:"الصورة كاملة"},
en:{share:"Share channel",fs:"Full screen",cast:"Cast to TV",max:"Enlarge",res:"Restore size",min:"Minimize",fill:"Fill the frame (crop)",x:"Close",pu:"Show the top part",pd:"Show the bottom part",mute:"Mute",unmute:"Unmute",dn:"Volume down",up:"Volume up",vol:"Volume",copy:"Copy link",reopen:"Open TV",copied:"Link copied",castfb:"Open the link on your TV or share it",fillon:"Fill: top and bottom are cropped. Use the arrows to move",filloff:"Whole picture"},
fr:{share:"Partager la chaîne",fs:"Plein écran",cast:"Diffuser sur la TV",max:"Agrandir",res:"Rétablir la taille",min:"Réduire",fill:"Remplir le cadre (recadrer)",x:"Fermer",pu:"Afficher le haut",pd:"Afficher le bas",mute:"Couper le son",unmute:"Activer le son",dn:"Baisser le volume",up:"Monter le volume",vol:"Volume",copy:"Copier le lien",reopen:"Ouvrir la TV",copied:"Lien copié",castfb:"Ouvrez le lien sur votre TV ou partagez-le",fillon:"Remplissage : haut et bas rognés. Utilisez les flèches",filloff:"Image entière"},
es:{share:"Compartir canal",fs:"Pantalla completa",cast:"Enviar a la TV",max:"Ampliar",res:"Restaurar tamaño",min:"Minimizar",fill:"Llenar el marco (recortar)",x:"Cerrar",pu:"Mostrar la parte superior",pd:"Mostrar la parte inferior",mute:"Silenciar",unmute:"Activar sonido",dn:"Bajar volumen",up:"Subir volumen",vol:"Volumen",copy:"Copiar enlace",reopen:"Abrir TV",copied:"Enlace copiado",castfb:"Abre el enlace en tu TV o compártelo",fillon:"Relleno: se recorta arriba y abajo. Usa las flechas",filloff:"Imagen completa"},
de:{share:"Kanal teilen",fs:"Vollbild",cast:"Auf den Fernseher übertragen",max:"Vergrößern",res:"Größe zurücksetzen",min:"Minimieren",fill:"Rahmen füllen (zuschneiden)",x:"Schließen",pu:"Oberen Teil zeigen",pd:"Unteren Teil zeigen",mute:"Stummschalten",unmute:"Ton einschalten",dn:"Leiser",up:"Lauter",vol:"Lautstärke",copy:"Link kopieren",reopen:"TV öffnen",copied:"Link kopiert",castfb:"Öffne den Link auf deinem Fernseher oder teile ihn",fillon:"Füllen: oben und unten beschnitten. Pfeile zum Verschieben",filloff:"Ganzes Bild"},
it:{share:"Condividi il canale",fs:"Schermo intero",cast:"Trasmetti alla TV",max:"Ingrandisci",res:"Ripristina dimensioni",min:"Riduci",fill:"Riempi il riquadro (ritaglia)",x:"Chiudi",pu:"Mostra la parte alta",pd:"Mostra la parte bassa",mute:"Disattiva audio",unmute:"Attiva audio",dn:"Abbassa il volume",up:"Alza il volume",vol:"Volume",copy:"Copia il link",reopen:"Apri la TV",copied:"Link copiato",castfb:"Apri il link sulla TV o condividilo",fillon:"Riempimento: sopra e sotto ritagliati. Usa le frecce",filloff:"Immagine intera"},
pt:{share:"Compartilhar canal",fs:"Tela cheia",cast:"Transmitir para a TV",max:"Ampliar",res:"Restaurar tamanho",min:"Minimizar",fill:"Preencher o quadro (cortar)",x:"Fechar",pu:"Mostrar a parte de cima",pd:"Mostrar a parte de baixo",mute:"Silenciar",unmute:"Ativar som",dn:"Diminuir volume",up:"Aumentar volume",vol:"Volume",copy:"Copiar link",reopen:"Abrir TV",copied:"Link copiado",castfb:"Abra o link na sua TV ou compartilhe",fillon:"Preenchimento: topo e base cortados. Use as setas",filloff:"Imagem inteira"},
ru:{share:"Поделиться каналом",fs:"На весь экран",cast:"Показать на телевизоре",max:"Увеличить",res:"Вернуть размер",min:"Свернуть",fill:"Заполнить кадр (обрезать)",x:"Закрыть",pu:"Показать верх",pd:"Показать низ",mute:"Выключить звук",unmute:"Включить звук",dn:"Тише",up:"Громче",vol:"Громкость",copy:"Копировать ссылку",reopen:"Открыть ТВ",copied:"Ссылка скопирована",castfb:"Откройте ссылку на телевизоре или поделитесь ею",fillon:"Заполнение: верх и низ обрезаются. Двигайте стрелками",filloff:"Кадр целиком"},
tr:{share:"Kanalı paylaş",fs:"Tam ekran",cast:"TV'ye yansıt",max:"Büyüt",res:"Boyutu geri al",min:"Küçült",fill:"Çerçeveyi doldur (kırp)",x:"Kapat",pu:"Üst kısmı göster",pd:"Alt kısmı göster",mute:"Sesi kapat",unmute:"Sesi aç",dn:"Sesi azalt",up:"Sesi artır",vol:"Ses düzeyi",copy:"Bağlantıyı kopyala",reopen:"TV'yi aç",copied:"Bağlantı kopyalandı",castfb:"Bağlantıyı TV'nizde açın veya paylaşın",fillon:"Doldur: üst ve alt kırpılır. Oklarla kaydırın",filloff:"Görüntünün tamamı"},
hi:{share:"चैनल साझा करें",fs:"पूर्ण स्क्रीन",cast:"टीवी पर दिखाएँ",max:"बड़ा करें",res:"आकार वापस करें",min:"छोटा करें",fill:"फ़्रेम भरें (काटें)",x:"बंद करें",pu:"ऊपरी हिस्सा दिखाएँ",pd:"निचला हिस्सा दिखाएँ",mute:"आवाज़ बंद करें",unmute:"आवाज़ चालू करें",dn:"आवाज़ कम करें",up:"आवाज़ बढ़ाएँ",vol:"आवाज़ का स्तर",copy:"लिंक कॉपी करें",reopen:"टीवी खोलें",copied:"लिंक कॉपी हो गया",castfb:"लिंक को अपने टीवी पर खोलें या साझा करें",fillon:"भरें: ऊपर और नीचे कटेंगे। तीरों से खिसकाएँ",filloff:"पूरी तस्वीर"},
ja:{share:"チャンネルを共有",fs:"全画面",cast:"テレビに映す",max:"拡大",res:"元のサイズに戻す",min:"最小化",fill:"枠を埋める（切り取り）",x:"閉じる",pu:"上部を表示",pd:"下部を表示",mute:"ミュート",unmute:"ミュート解除",dn:"音量を下げる",up:"音量を上げる",vol:"音量",copy:"リンクをコピー",reopen:"テレビを開く",copied:"リンクをコピーしました",castfb:"リンクをテレビで開くか共有してください",fillon:"枠いっぱい：上下を切り取ります。矢印で動かせます",filloff:"全体表示"},
ko:{share:"채널 공유",fs:"전체 화면",cast:"TV로 보내기",max:"확대",res:"크기 복원",min:"최소화",fill:"프레임 채우기(잘라내기)",x:"닫기",pu:"위쪽 보기",pd:"아래쪽 보기",mute:"음소거",unmute:"음소거 해제",dn:"볼륨 낮추기",up:"볼륨 높이기",vol:"볼륨",copy:"링크 복사",reopen:"TV 열기",copied:"링크를 복사했습니다",castfb:"링크를 TV에서 열거나 공유하세요",fillon:"채우기: 위아래가 잘립니다. 화살표로 이동",filloff:"전체 화면 비율"},
zh:{share:"分享频道",fs:"全屏",cast:"投屏到电视",max:"放大",res:"还原大小",min:"最小化",fill:"填满画面（裁剪）",x:"关闭",pu:"显示上部",pd:"显示下部",mute:"静音",unmute:"取消静音",dn:"减小音量",up:"增大音量",vol:"音量",copy:"复制链接",reopen:"打开电视",copied:"链接已复制",castfb:"请在电视上打开链接或分享",fillon:"填满：上下会被裁剪。用箭头移动",filloff:"完整画面"}};
function L(k){var l=(document.documentElement.lang||navigator.language||"ar").toLowerCase().slice(0,2);var d=T[l]||T.en;return d[k]||T.en[k]||k}
var KEY={"مشاركة القناة":"share","ملء الشاشة":"fs","عرض على التلفزيون":"cast","تكبير":"max","استعادة الحجم":"res","تصغير":"min","ملء الشاشة بالقص":"fill","إغلاق":"x","إظهار الجزء الأعلى":"pu","إظهار الجزء الأسفل":"pd","كتم الصوت":"mute","خفض الصوت":"dn","رفع الصوت":"up"};
function own(el,t){el.__own=1;Element.prototype.setAttribute.call(el,"aria-label",t);Element.prototype.setAttribute.call(el,"title",t);el.__own=0}
function lock(el){el.setAttribute=function(a,v){if((a==="aria-label"||a==="title")&&!el.__own)return;return Element.prototype.setAttribute.call(el,a,v)}}
function relabel(){if(!tvc)return;var n=tvc.querySelectorAll("[data-k]");for(var i=0;i<n.length;i++){var k=n[i].getAttribute("data-k"),t=L(k);if(n[i].tagName==="BUTTON"&&n[i].classList.contains("t"))n[i].setAttribute("data-t",t);else own(n[i],t)}
 if(els.mute){var mk=(muted||vol===0)?"unmute":"mute";els.mute.setAttribute("data-k2",mk);own(els.mute,L(mk))}
 if(els.rng){els.rng.__own=1;Element.prototype.setAttribute.call(els.rng,"aria-label",L("vol"));els.rng.__own=0}if(els.reopen){els.reopen.setAttribute("data-t","\u25B6 "+L("reopen"));own(els.reopen,L("reopen"))}}
function ifr(){return fr&&fr.querySelector("iframe#glFrame")}
function rv(){var v=fr&&fr.querySelector("video.glrv, video");return v&&v.style.display!=="none"&&v.getAttribute("src")?v:null}
function yt(func,args){var f=ifr();if(!f||!f.contentWindow)return;try{f.contentWindow.postMessage(JSON.stringify({event:"command",func:func,args:args||[]}),"*")}catch(e){}}
function apply(){
 var v=rv();
 if(v){try{v.volume=vol/100;v.muted=muted;if(v.paused)v.play().catch(function(){})}catch(e){}}
 var f=ifr();if(f&&f.getAttribute("src")){yt("setVolume",[vol]);yt(muted?"mute":"unMute")}
 paint()}
function paint(){
 els.mute.innerHTML=(muted||vol===0)?I.mute:I.vol;
 els.mute.setAttribute("aria-label",L((muted||vol===0)?"unmute":"mute"));els.mute.title=L((muted||vol===0)?"unmute":"mute");
 els.rng.value=muted?0:vol;els.vn.textContent=muted?"0":String(vol)}
function setVol(n,fromUser){n=Math.max(0,Math.min(100,Math.round(n)));if(fromUser)touched=true;vol=n||vol;muted=(n===0);if(n===0&&fromUser){}else if(n>0){vol=n}apply()}
function toast(t){els.toast.setAttribute("data-t",t);els.toast.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){els.toast.classList.remove("on")},2200)}
function chName(){var b=document.querySelector("#glTv .gl-tabs button.on");return b?b.textContent.trim():"SMT"}
function baseOrigin(){return /(\.web\.app|\.firebaseapp\.com)$/.test(location.hostname)?"https://sotamochi.pages.dev":location.origin}
function shareData(){var n=chName(),b=baseOrigin(),ed=document.getElementById("glEdu"),es=ed&&ed.getAttribute("src"),u;
 if(es&&/^\/teach/.test(es))u=b+es.split("#")[0];
 else{var on=document.querySelector("#glTv .gl-tabs button.on"),ch=on&&on.getAttribute("data-ch");u=b+location.pathname+(ch?"?tv="+encodeURIComponent(ch):"")}
 return{title:"Sotamochi TV \u00b7 "+n,text:"Sotamochi TV \u00b7 "+n,url:u}}
function doShare(){
 var d=shareData();
 if(navigator.share){navigator.share(d).catch(function(){});return}
 var sh=els.share;sh.classList.toggle("on");
 var u=encodeURIComponent(d.url),t=encodeURIComponent(d.text);
 els.wa.href="https://wa.me/?text="+t+"%20"+u;els.tg.href="https://t.me/share/url?url="+u+"&text="+t}
function cast(){
 var v=rv()||fr.querySelector("video");var d=shareData();
 function fb(){toast(L("castfb"));doShare()}
 if(v&&v.remote&&v.remote.prompt){v.remote.prompt().catch(function(){fb()});return}
 if(window.PresentationRequest){try{new PresentationRequest([d.url]).start().catch(function(){fb()});return}catch(e){}}
 fb()}
function copy(){var d=shareData();els.share.classList.remove("on");
 function ok(){toast(L("copied"))}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(d.url).then(ok,function(){fb()})}else fb();
 function fb(){var ta=document.createElement("textarea");ta.value=d.url;ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok()}catch(e){toast(d.url)}ta.remove()}}
function mode(m){fr.classList.remove("tvmax","tvmin");els.share.classList.remove("on");
 if(m==="max")fr.classList.add("tvmax");if(m==="min")fr.classList.add("tvmin");
 if(m){ph.style.height=ph.__h||"0px"}
 }
function keepSpace(){if(!fr.classList.contains("tvmax")&&!fr.classList.contains("tvmin")&&!fr.classList.contains("tvx")){ph.__h=fr.offsetHeight+"px"}}
function setMode(m){keepSpace();mode(m);ph.style.display=(m||fr.classList.contains("tvx"))?"block":"none";ph.style.height=ph.__h||"0"}
function close_(){keepSpace();if(document.fullscreenElement)document.exitFullscreen();var v=rv();if(v)try{v.pause()}catch(e){}yt("pauseVideo");mode(null);fr.classList.add("tvx");ph.style.display="none";els.reopen.classList.add("on")}
function reopen(){fr.classList.remove("tvx");els.reopen.classList.remove("on");ph.style.display="none";var v=rv();if(v)try{v.play()}catch(e){}yt("playVideo")}
function fs(){var e=fr;if(document.fullscreenElement||document.webkitFullscreenElement){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
 var rq=e.requestFullscreen||e.webkitRequestFullscreen;
 if(rq){try{var p=rq.call(e);if(p&&p.catch)p.catch(function(){setMode("max")})}catch(x){setMode("max")}}else setMode("max")}
var fillOn=false,panV=50;try{fillOn=true;var pv=parseInt(localStorage.getItem("sm_tv_pan"),10);if(pv>=0&&pv<=100)panV=pv}catch(e){}
function setFill(on,note){fillOn=true;fr.classList.toggle("tvfill",fillOn&&fr.classList.contains("canfill"));fr.style.setProperty("--tvp",panV+"%");if(note)toast(fillOn?L("fillon"):L("filloff"))}
function pp(d){panV=Math.max(0,Math.min(100,panV+d));try{localStorage.setItem("sm_tv_pan",String(panV))}catch(e){}fr.style.setProperty("--tvp",panV+"%")}
function canFill(){return fr.classList.contains("v")||!!rv()||!!fr.querySelector("video")}
function btn(cls,html,label,fn){var b=document.createElement("button");b.setAttribute("translate","no");b.setAttribute("data-k",KEY[label]||"");lock(b);b.type="button";b.className=cls;b.innerHTML=html;b.setAttribute("aria-label",label);b.title=label;b.addEventListener("click",function(ev){ev.stopPropagation();fn()});return b}
function talOpen(a){var f=document.querySelector("#glTv .gl-frame");if(!f)return;var x=f.querySelector(".tvtal");if(!x){x=document.createElement("iframe");x.className="tvtal";x.title="Talent Support";x.src=a.getAttribute("href");f.insertBefore(x,f.firstChild)}f.classList.add("tvtalk");f.classList.remove("tvx");var v=f.querySelector("video");if(v)try{v.pause()}catch(e){}var i=f.querySelector("iframe#glFrame");if(i)try{i.contentWindow.postMessage(JSON.stringify({event:"command",func:"pauseVideo",args:[]}),"*")}catch(e){}}
function talClose(){var f=document.querySelector("#glTv .gl-frame");if(!f)return;var x=f.querySelector(".tvtal");if(x)x.remove();f.classList.remove("tvtalk")}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("#glTv .gl-tal");if(a){e.preventDefault();e.stopPropagation();talOpen(a);return}var b=e.target.closest&&e.target.closest("#glTv .gl-tabs button");if(b)talClose()},true);
function build(){
 fr=document.querySelector("#glTv .gl-frame");if(!fr||fr.querySelector(".tvc"))return;
 tvc=document.createElement("div");tvc.className="tvc";
 var top=document.createElement("div");top.className="top";
 els.bSh=btn("bSh",I.sh,"مشاركة القناة",doShare);
 els.bFs=btn("bFs",I.fs,"ملء الشاشة",fs);
 els.bCast=btn("bCast",I.cast,"عرض على التلفزيون",cast);
 els.bMax=btn("bMax",I.max,"تكبير",function(){setMode("max")});
 els.bRes=btn("bRes",I.res,"استعادة الحجم",function(){setMode(null)});
 els.bMin=btn("bMin",I.min,"تصغير",function(){setMode("min")});
 els.bFill=btn("bFill",I.fill,"ملء الشاشة بالقص",function(){setFill(!fillOn,true)});
 els.bX=btn("bX",I.x,"إغلاق",close_);
 [els.bFill,els.bCast,els.bSh,els.bFs,els.bMax,els.bRes,els.bMin,els.bX].forEach(function(b){top.appendChild(b)});
 var pan=document.createElement("div");pan.className="pan";
 pan.appendChild(btn("bPu",I.pu,"إظهار الجزء الأعلى",function(){pp(-25)}));pan.appendChild(btn("bPd",I.pd,"إظهار الجزء الأسفل",function(){pp(25)}));
 var mid=document.createElement("div");mid.className="mid";
 els.mute=btn("bMute",I.vol,"كتم الصوت",function(){touched=true;if(muted||vol===0){muted=false;if(vol===0)vol=60}else muted=true;apply()});
 els.dn=btn("bDn",I.dn,"خفض الصوت",function(){touched=true;muted=false;vol=Math.max(0,(muted?vol:vol)-10);if(vol===0)muted=true;apply()});
 els.up=btn("bUp",I.up,"رفع الصوت",function(){touched=true;muted=false;vol=Math.min(100,vol+10);apply()});
 els.rng=document.createElement("input");els.rng.type="range";els.rng.min=0;els.rng.max=100;els.rng.step=1;els.rng.setAttribute("aria-label",L("vol"));lock(els.rng);
 els.rng.addEventListener("input",function(){touched=true;var n=+els.rng.value;if(n===0){muted=true}else{muted=false;vol=n}apply()});
 els.vn=document.createElement("span");els.vn.className="vn";
 [els.mute,els.dn,els.rng,els.up,els.vn].forEach(function(b){mid.appendChild(b)});
 els.share=document.createElement("div");els.share.className="share";
 els.wa=document.createElement("a");els.wa.target="_blank";els.wa.rel="noopener";els.wa.textContent="WhatsApp";
 els.tg=document.createElement("a");els.tg.target="_blank";els.tg.rel="noopener";els.tg.textContent="Telegram";
 var cp=document.createElement("button");cp.type="button";cp.className="t";cp.setAttribute("data-t",L("copy"));cp.setAttribute("data-k","copy");cp.setAttribute("translate","no");cp.addEventListener("click",function(e){e.stopPropagation();copy()});
 [els.wa,els.tg,cp].forEach(function(b){els.share.appendChild(b)});
 els.toast=document.createElement("div");els.toast.className="toast";
 [top,pan,mid,els.share,els.toast].forEach(function(b){tvc.appendChild(b)});
 tvc.setAttribute("translate","no");tvc.setAttribute("data-no-tr","1");tvc.className+=" notranslate";fr.appendChild(tvc);relabel();
 ph=document.createElement("div");ph.style.display="none";fr.parentNode.insertBefore(ph,fr);
 els.reopen=document.createElement("button");els.reopen.type="button";els.reopen.className="tv-reopen";els.reopen.setAttribute("translate","no");els.reopen.setAttribute("data-no-tr","1");els.reopen.setAttribute("data-t","\u25B6 "+L("reopen"));els.reopen.addEventListener("click",reopen);
 fr.parentNode.insertBefore(els.reopen,fr.nextSibling);
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&(fr.classList.contains("tvmax")))setMode(null)});
 window.addEventListener("message",function(e){var f=ifr();if(!f||e.source!==f.contentWindow)return;var d=e.data;if(typeof d==="string"){try{d=JSON.parse(d)}catch(x){return}}
  if(d&&d.event==="infoDelivery"&&d.info&&typeof d.info.volume==="number"&&typeof d.info.muted==="boolean"&&!touched){muted=d.info.muted;if(d.info.volume>0)vol=Math.round(d.info.volume);paint()}});
 function listen(){var f=ifr();if(!f||!f.contentWindow)return;try{f.contentWindow.postMessage(JSON.stringify({event:"listening",id:1,channel:"widget"}),"*")}catch(e){}if(touched)setTimeout(apply,600)}
 var f0=ifr();if(f0)f0.addEventListener("load",listen);
 var lastSrc="";setInterval(function(){var f=ifr();if(f&&(f.getAttribute("src")||"")!==lastSrc){lastSrc=f.getAttribute("src")||"";if(!touched)muted=/[?&]mute=1/.test(lastSrc)||muted;paint()}
  var fi=ifr(),so=fr.querySelector(".gl-soon");fr.classList.toggle("tvsoon",!!(so&&so.offsetParent&&fi&&fi.style.visibility==="hidden"));if(fi&&/\/shorts\/|tiktok|reel|vertical/i.test(fi.getAttribute("src")||""))fr.classList.add("v");relabel();var gv=fr.querySelectorAll("video");if(fi&&fi.getAttribute("src")&&fi.style.visibility!=="hidden"){for(var gi=0;gi<gv.length;gi++){if(gv[gi].style.display!=="none"){try{gv[gi].pause()}catch(e){}gv[gi].style.display="none"}}}var cf=canFill()||!!fr.querySelector("video");fr.classList.toggle("canfill",cf);fr.classList.toggle("tvfill",fillOn&&cf);fr.style.setProperty("--tvp",panV+"%");var ed=document.getElementById("glEdu"),vis=!!(ed&&ed.getAttribute("src"));tvc.querySelector(".mid").style.display=vis?"none":""},800);
 paint()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
setTimeout(build,1500);setTimeout(build,4000);
(function(){var m=/[?&]tv=([\w-]+)/.exec(location.search);if(!m)return;var n=0,iv=setInterval(function(){var b=document.querySelector('#glTv .gl-tabs button[data-ch="'+m[1]+'"]');if(b){clearInterval(iv);b.click()}else if(++n>40)clearInterval(iv)},500)})()})();
