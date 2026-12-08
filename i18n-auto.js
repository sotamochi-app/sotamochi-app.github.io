/* Sotamochi language bar: detects the visitor's language from the browser list, offers a visible Translate menu,
   keeps the choice across pages and sites (browser storage + ?lang=), translates Arabic text in place.
   Order: fixed glossary, site dictionary (window.__I18N), saved translations, then the free machine translator. No tracking. */
(function () {
  "use strict";
  var BASE = (function () { try { var s = document.currentScript && document.currentScript.src; if (s) return new URL(s).pathname.replace(/[^\/]*$/, ""); } catch (e) {} return "/"; })();
  var bundle = {}, KEY = "sm-lang", CK = "sm-tr2-", WORKER = "https://sota-helper.safwatbenali.workers.dev/tr";
  var L = { ar:"العربية", en:"English", fr:"Français", ja:"日本語", ko:"한국어", es:"Español", de:"Deutsch", pt:"Português", it:"Italiano", tr:"Türkçe", hi:"हिन्दी", ru:"Русский", zh:"中文", id:"Indonesia", ms:"Melayu", ur:"اردو", fa:"فارسی", bn:"বাংলা", nl:"Nederlands", sw:"Kiswahili" };
  var RTL = { ar:1, ur:1, fa:1, he:1 };
  var HOSTS = /(^|\.)(orbest-5c34a|sotamochi|sotamochi-asia|sotamochi-europe|sotamochi-america|sotamochi-africa|sotamochi-australia|sotahome|tach-school|sotafly-7tach|ads-by-7tach|francais-by-7tach|quran-kareem-by-7tach)\.web\.app$/;
  var AR = /[\u0600-\u06FF]/;
  var GL = { /* exact labels with fixed wording in every language */
    "إغلاق": { en:"Close", fr:"Fermer", es:"Cerrar", de:"Schließen", pt:"Fechar", it:"Chiudi", tr:"Kapat", ru:"Закрыть", zh:"关闭", ja:"閉じる", ko:"닫기", hi:"बंद करें" },
    "الرئيسية": { en:"Home", fr:"Accueil", es:"Inicio", de:"Start", pt:"Início", it:"Home", tr:"Ana sayfa", ru:"Главная", zh:"首页", ja:"ホーム", ko:"홈", hi:"होम" },
    "انضم الآن": { en:"Join now", fr:"Rejoindre", es:"Unirse ahora", de:"Jetzt beitreten", pt:"Entrar agora", it:"Iscriviti ora", tr:"Şimdi katıl", ru:"Вступить", zh:"立即加入", ja:"今すぐ参加", ko:"지금 가입", hi:"अभी जुड़ें" },
    "ثبّت التطبيق بضغطة واحدة": { en:"Install the app in one tap", fr:"Installez l'app en un geste", es:"Instala la app con un toque", de:"App mit einem Tipp installieren", pt:"Instale o app com um toque", it:"Installa l'app con un tocco", tr:"Uygulamayı tek dokunuşla kur", ru:"Установите приложение одним касанием", zh:"一键安装应用", ja:"ワンタップでアプリをインストール", ko:"한 번의 터치로 앱 설치", hi:"एक टैप में ऐप इंस्टॉल करें" },
    "نبض المجتمع": { en:"Community pulse", fr:"Pouls de la communauté", es:"Pulso de la comunidad", de:"Community-Puls", pt:"Pulso da comunidade", it:"Polso della community", tr:"Topluluk nabzı", ru:"Пульс сообщества", zh:"社区动态", ja:"コミュニティの動き", ko:"커뮤니티 소식", hi:"समुदाय की धड़कन" },
    "بث": { en:"Live", fr:"En direct", es:"En vivo", de:"Live", pt:"Ao vivo", it:"Diretta", tr:"Canlı", ru:"Эфир", zh:"直播", ja:"ライブ", ko:"라이브", hi:"लाइव" },
    "عضو ذكاء اصطناعي": { en:"AI member", fr:"Membre IA", es:"Miembro IA", ja:"AIメンバー", ko:"AI 회원", de:"KI-Mitglied", pt:"Membro de IA", it:"Membro IA", tr:"Yapay zekâ üyesi", ru:"Участник ИИ", zh:"AI成员", hi:"एआई सदस्य" },
    "تجريبية": { en:"Beta", fr:"Bêta", es:"Beta", ja:"ベータ", ko:"베타", de:"Beta", pt:"Beta", it:"Beta", tr:"Beta", ru:"Бета", zh:"测试版", hi:"बीटा" },
    "أعضاء الذكاء الاصطناعي": { en:"AI members", fr:"Membres IA", es:"Miembros IA", ja:"AIメンバー", ko:"AI 회원", de:"KI-Mitglieder", pt:"Membros de IA", it:"Membri IA", tr:"Yapay zekâ üyeleri", ru:"Участники ИИ", zh:"AI成员", hi:"एआई सदस्य" },
    "مشاهدات أعضاء ذكاء اصطناعي": { en:"Views by AI members", fr:"Vues des membres IA", es:"Vistas de miembros IA", ja:"AIメンバーの視聴回数", ko:"AI 회원 조회수", de:"Aufrufe von KI-Mitgliedern", pt:"Visualizações de membros de IA", it:"Visualizzazioni di membri IA", tr:"Yapay zekâ üyelerinin görüntülemeleri", ru:"Просмотры участников ИИ", zh:"AI成员的观看次数", hi:"एआई सदस्यों के व्यू" }
  };
  GL["لعبة الأطفال"] = {"en":"Children's game","fr":"Jeu pour enfants","es":"Juego infantil","tr":"Çocuk oyunu"};
  GL["أموش"] = {"en": "Amoush", "fr": "Amoush", "es": "Amoush", "tr": "Amoush", "de": "Amoush", "ru": "Amoush", "zh": "Amoush", "ja": "Amoush", "ko": "Amoush", "hi": "Amoush", "pt": "Amoush", "it": "Amoush"};
  GL["روفان"] = {"en": "Rovan", "fr": "Rovan", "es": "Rovan", "tr": "Rovan", "de": "Rovan", "ru": "Rovan", "zh": "Rovan", "ja": "Rovan", "ko": "Rovan", "hi": "Rovan", "pt": "Rovan", "it": "Rovan"};
  GL["مورا"] = {"en": "Mora", "fr": "Mora", "es": "Mora", "tr": "Mora", "de": "Mora", "ru": "Mora", "zh": "Mora", "ja": "Mora", "ko": "Mora", "hi": "Mora", "pt": "Mora", "it": "Mora"};
  GL["قرآن كريم"] = {"en": "Quran Kareem", "fr": "Le Saint Coran", "es": "El Sagrado Corán", "tr": "Kuran-ı Kerim", "de": "Quran Kareem", "ru": "Quran Kareem", "zh": "Quran Kareem", "ja": "Quran Kareem", "ko": "Quran Kareem", "hi": "Quran Kareem", "pt": "Quran Kareem", "it": "Quran Kareem"};
  GL["ميوزك سوتاموتشي"] = {"en":"Sotamochi Music"};
  GL["SMT تعليمي"] = {"en":"SMT Education"};
  GL["دعم المواهب"] = {"en":"Talent Support"};
  GL["سوتاموتشي شات"] = {"en":"Sotamochi Chat"};
  GL["سيفن تاتش · 7TACH"] = {"en":"7TACH"};
  GL["خدمة قرآن كريم"] = {"en":"Quran Kareem"};
  GL["مجلة سوتاموتشي الناطقة"] = {"en":"Talking Magazine"};
  GL["SMT · سيم تي"] = {"en":"SMT"};
  GL["⬇️ ثبّت"] = {"en": "⬇️ Install", "fr": "⬇️ Installer", "es": "⬇️ Instalar", "tr": "⬇️ Yükle"};
  GL["افتح"] = {"en": "Open", "fr": "Ouvrir", "es": "Abrir", "tr": "Aç"};
  GL["سيفن تاتش إعلان"] = {"en": "Seven Touch Ads", "fr": "Annonces Seven Touch", "es": "Anuncios de Seven Touch", "tr": "Seven Touch Reklam"};
  GL["حفظ وتجويد وعربية"] = {"en": "Memorization, Tajweed and Arabic", "fr": "Mémorisation, tajwid et arabe", "es": "Memorización, tayuid y árabe", "tr": "Hıfz, tecvid ve Arapça"};
  GL["مدرستي"] = {"en": "My School"};
  GL["فرنسي"] = {"en": "French"};
  GL["⬇️ ثبّت التطبيق بضغطة واحدة"] = GL["ثبّت التطبيق بضغطة واحدة"];
  /* hand-written labels for the mirror root buttons and bar (owner order 2026-12-06): no machine translation for these */
  /* hand-written card descriptions (same owner order) */
  GL["فيديوهات قصيرة وبث مباشر، ولكل عضو صفحة باسمه."] = {"en": "Short videos and live streams, and every member gets a page in their name.", "fr": "Des vidéos courtes et des directs, et chaque membre a une page à son nom.", "es": "Vídeos cortos y transmisiones en vivo, y cada miembro tiene una página con su nombre.", "de": "Kurzvideos und Livestreams, und jedes Mitglied bekommt eine eigene Seite.", "pt": "Vídeos curtos e transmissões ao vivo, e cada membro tem uma página com seu nome.", "it": "Video brevi e dirette, e ogni membro ha una pagina a suo nome.", "tr": "Kısa videolar ve canlı yayınlar; her üyenin kendi adına bir sayfası var.", "ru": "Короткие видео и прямые эфиры, и у каждого участника есть страница с его именем.", "zh": "短视频和直播，每位成员都有以自己名字命名的主页。", "ja": "短い動画とライブ配信。メンバー全員が自分の名前のページを持てます。", "ko": "짧은 동영상과 라이브 방송, 모든 회원에게 이름으로 된 페이지가 있습니다.", "hi": "छोटे वीडियो और लाइव प्रसारण, और हर सदस्य का अपने नाम का पेज होता है।"};
  GL["مورا شخصية تجمع النجوم وتلعب وتتعلم معك."] = {"en": "Mora is a character who gathers stars and plays and learns with you.", "fr": "Mora est un personnage qui ramasse des étoiles, joue et apprend avec toi.", "es": "Mora es un personaje que junta estrellas, juega y aprende contigo.", "de": "Mora ist eine Figur, die Sterne sammelt und mit dir spielt und lernt.", "pt": "Mora é uma personagem que junta estrelas, brinca e aprende com você.", "it": "Mora è un personaggio che raccoglie stelle, gioca e impara con te.", "tr": "Mora, yıldızları toplayan, seninle oynayan ve öğrenen bir karakterdir.", "ru": "Мора — персонаж, который собирает звёзды, играет и учится вместе с тобой.", "zh": "Mora 是一个收集星星、和你一起玩耍和学习的角色。", "ja": "Mora は星を集めて、あなたと一緒に遊び、学ぶキャラクターです。", "ko": "Mora는 별을 모으고 당신과 함께 놀고 배우는 캐릭터입니다.", "hi": "Mora एक किरदार है जो तारे इकट्ठा करता है और आपके साथ खेलता और सीखता है।"};
  GL["بريد الوارد"] = {"en": "Inbox", "fr": "Boîte de réception", "es": "Bandeja de entrada", "de": "Posteingang", "pt": "Caixa de entrada", "it": "Posta in arrivo", "tr": "Gelen kutusu", "ru": "Входящие", "zh": "收件箱", "ja": "受信トレイ", "ko": "받은 편지함", "hi": "इनबॉक्स"};
  GL["المرسل"] = {"en": "Sent", "fr": "Envoyés", "es": "Enviados", "de": "Gesendet", "pt": "Enviados", "it": "Inviati", "tr": "Gönderilenler", "ru": "Отправленные", "zh": "已发送", "ja": "送信済み", "ko": "보낸 편지", "hi": "भेजे गए"};
  GL["SMT Mail · سيم تي ميل: بريد الوارد"] = {"en": "SMT Mail: Inbox", "fr": "SMT Mail : boîte de réception", "es": "SMT Mail: bandeja de entrada", "de": "SMT Mail: Posteingang", "pt": "SMT Mail: caixa de entrada", "it": "SMT Mail: posta in arrivo", "tr": "SMT Mail: gelen kutusu", "ru": "SMT Mail: входящие", "zh": "SMT Mail：收件箱", "ja": "SMT Mail：受信トレイ", "ko": "SMT Mail: 받은 편지함", "hi": "SMT Mail: इनबॉक्स"};
  GL["SMT Mail · سيم تي ميل: المرسل"] = {"en": "SMT Mail: Sent", "fr": "SMT Mail : envoyés", "es": "SMT Mail: enviados", "de": "SMT Mail: gesendet", "pt": "SMT Mail: enviados", "it": "SMT Mail: inviati", "tr": "SMT Mail: gönderilenler", "ru": "SMT Mail: отправленные", "zh": "SMT Mail：已发送", "ja": "SMT Mail：送信済み", "ko": "SMT Mail: 보낸 편지", "hi": "SMT Mail: भेजे गए"};
  GL["SMT Mail · سيم تي ميل"] = {"en": "SMT Mail", "fr": "SMT Mail", "es": "SMT Mail", "de": "SMT Mail", "pt": "SMT Mail", "it": "SMT Mail", "tr": "SMT Mail", "ru": "SMT Mail", "zh": "SMT Mail", "ja": "SMT Mail", "ko": "SMT Mail", "hi": "SMT Mail"};
  GL["افتح مورا"] = {"en": "Open Mora", "fr": "Ouvrir Mora", "es": "Abrir Mora", "de": "Mora öffnen", "pt": "Abrir Mora", "it": "Apri Mora", "tr": "Mora'yı aç", "ru": "Открыть Mora", "zh": "打开 Mora", "ja": "Mora を開く", "ko": "Mora 열기", "hi": "Mora खोलें"};
  GL["افتح سيتا توك"] = {"en": "Open Sita Tok", "fr": "Ouvrir Sita Tok", "es": "Abrir Sita Tok", "de": "Sita Tok öffnen", "pt": "Abrir Sita Tok", "it": "Apri Sita Tok", "tr": "Sita Tok'u aç", "ru": "Открыть Sita Tok", "zh": "打开 Sita Tok", "ja": "Sita Tok を開く", "ko": "Sita Tok 열기", "hi": "Sita Tok खोलें"};
  GL["افتح Sotamochi Home"] = {"en": "Open Sotamochi Home", "fr": "Ouvrir Sotamochi Home", "es": "Abrir Sotamochi Home", "de": "Sotamochi Home öffnen", "pt": "Abrir o Sotamochi Home", "it": "Apri Sotamochi Home", "tr": "Sotamochi Home'u aç", "ru": "Открыть Sotamochi Home", "zh": "打开 Sotamochi Home", "ja": "Sotamochi Home を開く", "ko": "Sotamochi Home 열기", "hi": "Sotamochi Home खोलें"};
  GL["افتح البث كاملًا"] = {"en": "Open the full live stream", "fr": "Ouvrir le direct complet", "es": "Abrir la transmisión completa", "de": "Den kompletten Livestream öffnen", "pt": "Abrir a transmissão completa", "it": "Apri la diretta completa", "tr": "Tam canlı yayını aç", "ru": "Открыть полную трансляцию", "zh": "打开完整直播", "ja": "フル配信を開く", "ko": "전체 라이브 열기", "hi": "पूरा लाइव प्रसारण खोलें"};
  GL["افتح الرئيسية"] = {"en": "Open Home", "fr": "Ouvrir l'accueil", "es": "Abrir la página de inicio", "de": "Startseite öffnen", "pt": "Abrir a página inicial", "it": "Apri la home", "tr": "Ana sayfayı aç", "ru": "Открыть главную", "zh": "打开主页", "ja": "ホームを開く", "ko": "홈 열기", "hi": "होम खोलें"};
  GL["افتح حسابك المجاني · Open my free account"] = {"en": "Open my free account", "fr": "Ouvrir mon compte gratuit", "es": "Abrir mi cuenta gratuita", "de": "Mein kostenloses Konto öffnen", "pt": "Abrir minha conta gratuita", "it": "Apri il mio account gratuito", "tr": "Ücretsiz hesabımı aç", "ru": "Открыть мой бесплатный аккаунт", "zh": "打开我的免费账户", "ja": "無料アカウントを開く", "ko": "내 무료 계정 열기", "hi": "मेरा मुफ़्त खाता खोलें"};
  GL["سيتا توك (Sita Tok)"] = {"en": "Sita Tok", "fr": "Sita Tok", "es": "Sita Tok", "de": "Sita Tok", "pt": "Sita Tok", "it": "Sita Tok", "tr": "Sita Tok", "ru": "Sita Tok", "zh": "Sita Tok", "ja": "Sita Tok", "ko": "Sita Tok", "hi": "Sita Tok"};
  GL["غرفة البث"] = {"en": "Live room", "fr": "Salle en direct", "es": "Sala en vivo", "de": "Live-Raum", "pt": "Sala ao vivo", "it": "Sala live", "tr": "Canlı oda", "ru": "Комната эфира", "zh": "直播间", "ja": "ライブルーム", "ko": "라이브 룸", "hi": "लाइव रूम"};
  GL["الخدمات"] = {"en": "Services", "fr": "Services", "es": "Servicios", "de": "Dienste", "pt": "Serviços", "it": "Servizi", "tr": "Hizmetler", "ru": "Сервисы", "zh": "服务", "ja": "サービス", "ko": "서비스", "hi": "सेवाएँ"};
  GL["ادعُ أصدقاءك"] = {"en": "Invite your friends", "fr": "Invite tes amis", "es": "Invita a tus amigos", "de": "Lade deine Freunde ein", "pt": "Convide seus amigos", "it": "Invita i tuoi amici", "tr": "Arkadaşlarını davet et", "ru": "Пригласите друзей", "zh": "邀请你的朋友", "ja": "友達を招待", "ko": "친구 초대", "hi": "अपने दोस्तों को आमंत्रित करें"};
  GL["رسائلي"] = {"en": "My messages", "fr": "Mes messages", "es": "Mis mensajes", "de": "Meine Nachrichten", "pt": "Minhas mensagens", "it": "I miei messaggi", "tr": "Mesajlarım", "ru": "Мои сообщения", "zh": "我的消息", "ja": "私のメッセージ", "ko": "내 메시지", "hi": "मेरे संदेश"};
  GL["الوضع الليلي"] = {"en": "Night mode", "fr": "Mode nuit", "es": "Modo nocturno", "de": "Nachtmodus", "pt": "Modo noturno", "it": "Modalità notte", "tr": "Gece modu", "ru": "Ночной режим", "zh": "夜间模式", "ja": "ナイトモード", "ko": "야간 모드", "hi": "नाइट मोड"};
  GL["الإشعارات"] = {"en": "Notifications", "fr": "Notifications", "es": "Notificaciones", "de": "Benachrichtigungen", "pt": "Notificações", "it": "Notifiche", "tr": "Bildirimler", "ru": "Уведомления", "zh": "通知", "ja": "通知", "ko": "알림", "hi": "सूचनाएँ"};
  GL["بحث بالصوت"] = {"en": "Voice search", "fr": "Recherche vocale", "es": "Búsqueda por voz", "de": "Sprachsuche", "pt": "Pesquisa por voz", "it": "Ricerca vocale", "tr": "Sesli arama", "ru": "Голосовой поиск", "zh": "语音搜索", "ja": "音声検索", "ko": "음성 검색", "hi": "वॉइस खोज"};
  GL["قراءة رمز QR أو باركود"] = {"en": "Scan a QR or barcode", "fr": "Scanner un QR ou un code-barres", "es": "Escanear un QR o código de barras", "de": "QR- oder Barcode scannen", "pt": "Ler um QR ou código de barras", "it": "Scansiona un QR o codice a barre", "tr": "QR veya barkod oku", "ru": "Сканировать QR или штрих-код", "zh": "扫描二维码或条码", "ja": "QRまたはバーコードを読み取る", "ko": "QR 또는 바코드 스캔", "hi": "QR या बारकोड स्कैन करें"};
  GL["اللغة / Language"] = {"en": "Language", "fr": "Langue", "es": "Idioma", "de": "Sprache", "pt": "Idioma", "it": "Lingua", "tr": "Dil", "ru": "Язык", "zh": "语言", "ja": "言語", "ko": "언어", "hi": "भाषा"};
  GL["العملة / Currency"] = {"en": "Currency", "fr": "Devise", "es": "Moneda", "de": "Währung", "pt": "Moeda", "it": "Valuta", "tr": "Para birimi", "ru": "Валюта", "zh": "货币", "ja": "通貨", "ko": "통화", "hi": "मुद्रा"};
  GL["إزالة"] = {"en": "Remove", "fr": "Supprimer", "es": "Eliminar", "de": "Entfernen", "pt": "Remover", "it": "Rimuovi", "tr": "Kaldır", "ru": "Удалить", "zh": "移除", "ja": "削除", "ko": "제거", "hi": "हटाएँ"};
  GL["أرفق صورة"] = {"en": "Attach a photo", "fr": "Joindre une photo", "es": "Adjuntar una foto", "de": "Foto anhängen", "pt": "Anexar uma foto", "it": "Allega una foto", "tr": "Fotoğraf ekle", "ru": "Прикрепить фото", "zh": "附加照片", "ja": "写真を添付", "ko": "사진 첨부", "hi": "फ़ोटो संलग्न करें"};
  GL["أرفق فيديو (رابط)"] = {"en": "Attach a video (link)", "fr": "Joindre une vidéo (lien)", "es": "Adjuntar un video (enlace)", "de": "Video anhängen (Link)", "pt": "Anexar um vídeo (link)", "it": "Allega un video (link)", "tr": "Video ekle (bağlantı)", "ru": "Прикрепить видео (ссылка)", "zh": "附加视频（链接）", "ja": "動画を添付（リンク）", "ko": "동영상 첨부(링크)", "hi": "वीडियो संलग्न करें (लिंक)"};
  GL["تثبيت التطبيق"] = {"en": "Install the app", "fr": "Installer l'app", "es": "Instalar la app", "de": "App installieren", "pt": "Instalar o app", "it": "Installa l'app", "tr": "Uygulamayı kur", "ru": "Установить приложение", "zh": "安装应用", "ja": "アプリをインストール", "ko": "앱 설치", "hi": "ऐप इंस्टॉल करें"};
  GL["تصفح أولاً"] = {"en": "Browse first", "fr": "Parcourir d'abord", "es": "Explorar primero", "de": "Zuerst stöbern", "pt": "Navegar primeiro", "it": "Sfoglia prima", "tr": "Önce göz at", "ru": "Сначала посмотреть", "zh": "先浏览", "ja": "まず見る", "ko": "먼저 둘러보기", "hi": "पहले ब्राउज़ करें"};
  GL["انضم إلى القارة"] = {"en": "Join the continent", "fr": "Rejoindre le continent", "es": "Unirse al continente", "de": "Dem Kontinent beitreten", "pt": "Entrar no continente", "it": "Unisciti al continente", "tr": "Kıtaya katıl", "ru": "Присоединиться к континенту", "zh": "加入大洲", "ja": "大陸に参加", "ko": "대륙에 가입", "hi": "महाद्वीप से जुड़ें"};
  GL["نسخ الرابط"] = {"en": "Copy the link", "fr": "Copier le lien", "es": "Copiar el enlace", "de": "Link kopieren", "pt": "Copiar o link", "it": "Copia il link", "tr": "Bağlantıyı kopyala", "ru": "Копировать ссылку", "zh": "复制链接", "ja": "リンクをコピー", "ko": "링크 복사", "hi": "लिंक कॉपी करें"};
  GL["تشغيل الصوت"] = {"en": "Play sound", "fr": "Activer le son", "es": "Reproducir sonido", "de": "Ton abspielen", "pt": "Reproduzir som", "it": "Riproduci audio", "tr": "Sesi aç", "ru": "Включить звук", "zh": "播放声音", "ja": "音声を再生", "ko": "소리 재생", "hi": "ध्वनि चलाएँ"};
  GL["إرسال"] = {"en": "Send", "fr": "Envoyer", "es": "Enviar", "de": "Senden", "pt": "Enviar", "it": "Invia", "tr": "Gönder", "ru": "Отправить", "zh": "发送", "ja": "送信", "ko": "보내기", "hi": "भेजें"};
  GL["كن شريكاً"] = {"en": "Become a partner", "fr": "Devenir partenaire", "es": "Ser socio", "de": "Partner werden", "pt": "Seja parceiro", "it": "Diventa partner", "tr": "Ortak ol", "ru": "Стать партнёром", "zh": "成为合作伙伴", "ja": "パートナーになる", "ko": "파트너 되기", "hi": "पार्टनर बनें"};
  GL["ابحث عن منتج أو خدمة أو شريك..."] = {"en": "Search for a product, service or partner...", "fr": "Chercher un produit, un service ou un partenaire...", "es": "Busca un producto, servicio o socio...", "de": "Produkt, Dienst oder Partner suchen...", "pt": "Pesquisar produto, serviço ou parceiro...", "it": "Cerca un prodotto, servizio o partner...", "tr": "Ürün, hizmet veya ortak ara...", "ru": "Поиск товара, услуги или партнёра...", "zh": "搜索产品、服务或合作伙伴...", "ja": "製品・サービス・パートナーを検索...", "ko": "상품, 서비스, 파트너 검색...", "hi": "उत्पाद, सेवा या पार्टनर खोजें..."};


  (function(){ var NM = {"سيتا":"Sita","سيتكس":"Setex","سيم تي":"SMT","سيمتي":"SMT","سيميتي":"SMT","سوتاموتشي":"Sotamochi","مورا":"Mora","أموش":"Amoush","روفان":"Rovan","سوتا دور":"Sota Dor","دور":"Sota Dor","سوتا":"Sota"};
    Object.keys(NM).forEach(function (k) { var o = {}; Object.keys(L).forEach(function (c) { if (c !== "ar" && c !== "ur" && c !== "fa") o[c] = NM[k]; }); GL[k] = o; }); })();
  (function(){ var G = {en:"game",fr:"Jeu",es:"Juego",de:"Spiel",pt:"Jogo",it:"Gioco",tr:"oyunu",ru:"Игра",zh:"游戏",ja:"ゲーム",ko:"게임",hi:"गेम"};
    [["أموش","Amoush"],["مورا","Mora"],["روفان","Rovan"]].forEach(function (n) { var o = {}; Object.keys(G).forEach(function (c) { o[c] = (c === "en" || c === "tr") ? n[1] + " " + G[c] : (c === "de" ? n[1] + "-" + G[c] : (c === "zh" || c === "ja" || c === "ko" || c === "hi" ? n[1] + " " + G[c] : G[c] + " " + n[1])); }); GL["لعبة " + n[0]] = o; }); })();
  var NAMES = [["سوتاموتشي", "Sotamochi"], ["سيفن تاتش", "Seven Touch"], ["سوتافلاي", "Sotafly"]];
  var NATIVE = {"العربية":1,"اردو":1,"فارسی":1}; Object.keys(L).forEach(function (k) { NATIVE[L[k]] = 1; }); NATIVE["اردو"] = 1; NATIVE["فارسی"] = 1; NATIVE["العربية"] = 1;
  function norm(s) { return String(s).replace(/\s+/g, " ").trim(); }
  function pick() {
    try { var m = /[?&]lang=([a-z]{2})/.exec(location.search); if (m && L[m[1]]) return m[1]; } catch (e) {}
    try { if (localStorage.getItem("orb-lang-chosen") === "1") { var s = localStorage.getItem(KEY); if (s && L[s]) return s; var o = localStorage.getItem("orb-lang"); if (o && L[o]) return o; } } catch (e) {}
    try { var nl = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "ar"]); for (var i = 0; i < nl.length; i++) { var c = String(nl[i] || "").toLowerCase().split("-")[0]; if (c === "nb" || c === "nn") c = "no"; if (c === "in") c = "id"; if (L[c]) return c; } return "en"; } catch (e) {}
    return "ar";
  }
  var LANG = pick();
  function save(l) { try { localStorage.setItem(KEY, l); localStorage.setItem("orb-lang", l); } catch (e) {} }
  save(LANG);
  document.documentElement.lang = LANG; document.documentElement.dir = RTL[LANG] ? "rtl" : "ltr";
  var cache = {}; function loadCache(l) { try { cache = JSON.parse(localStorage.getItem(CK + l) || "{}"); } catch (e) { cache = {}; } }
  function saveCache(l) { try { var s = JSON.stringify(cache); if (s.length < 1500000) localStorage.setItem(CK + l, s); } catch (e) {} }
  var orig = new WeakMap(), applied = new WeakMap(), queue = {}, timer = null, failed = {}, busy = false;
  var GETP = /\/get\/?$/.test(location.pathname), GETN = {"تعليم":"School","الخدمة الذكية":"Smart Platform","إعلانات":"Ads","فرنسي":"French","القرآن":"Quran","القرآن الكريم":"Quran","الترويج":"Promo","الترحيب":"Welcome","الألعاب":"Games","الراديو":"Radio","الأماكن":"Places","السياحة":"Tourism","المجموعة":"Group","المنتجات":"Products","الشركاء":"Partners","الاقتراحات":"Feedback","مورا":"Mora","أموش":"Amoush","روفان":"Rovan","بابا شار":"Baba Shar","سوتافلاي":"Sotafly","سوتاموتشي":"Sotamochi","سيفن تاتش":"Seven Touch","إعلانات سيفن تاتش":"Seven Touch Ads"};
  var OWN = { en: 1, fr: 1, es: 1, tr: 1 };
  var BRF = [[/\b(?:7|Sept|Siete|Sieben|Yedi|Sete|Sette|Seven)[ -]?Touch\b/gi,'Seven Touch'],[/ソタ[・\-]?モチ|ソータモチ|スティー・モシ|ソタ・ムッシー|スータ・ムシ/g,'Sotamochi'],[/소타\s?모치|수타\s?모시|소타\s?모시/g,'Sotamochi'],[/索塔莫奇|苏达·莫西|索塔·莫奇|苏达莫西|苏达摩西/g,'Sotamochi'],[/Сотамочи|Сота Мочи|Сута Моцзи|Сота-Мочи/g,'Sotamochi'],[/सुता मोजी|सुटा मोजी|सोटामोची|सोतामोची/g,'Sotamochi'],[/Sotamochi/g,'Sotamochi'],[/Suta ?Mochi|Sota ?Mochi|Sotamotschi/g,'Sotamochi'],[/七个触摸|七触摸|セブンタッチ|7 ?タッチ|7 ?터치|세븐 ?터치|सात टच|Sieben Touch/g,'Seven Touch']];
  function brandFix(t) { if (LANG === 'ar' || typeof t !== 'string') return t; for (var i = 0; i < BRF.length; i++) t = t.replace(BRF[i][0], BRF[i][1]); return t; }
  function fromDict(k) { var r = fromDict0(k); return r ? brandFix(r) : r; }
  function fromDict0(k) {
    if (GETP && GETN[k]) return GETN[k];
    var g = GL[k]; if (g && g[LANG]) return g[LANG]; if (g && g.en && LANG !== "ar" && !OWN[LANG] && !(bundle[LANG] && bundle[LANG][k])) return g.en;
    var D = window.__I18N; if (D && D[LANG] && D[LANG][k]) return D[LANG][k];
    if (!OWN[LANG] && bundle[LANG] && bundle[LANG][k]) return bundle[LANG][k];
    return cache[k] || (bundle[LANG] && bundle[LANG][k]) || null;
  }
  function setNode(n, o, tr) { var m = /^(\s*)[\s\S]*?(\s*)$/.exec(o); applied.set(n, tr); tr = brandFix(tr); var nv = m[1] + tr + m[2]; if (n.nodeValue !== nv) n.nodeValue = nv; }
  function handleNode(n) {
    if (LANG !== "ar" && !bundle[LANG]) return;
    var cur = n.nodeValue; if (cur && applied.has(n) && cur.trim() === String(applied.get(n)).trim()) return; if (!cur || !AR.test(cur)) { if (applied.has(n) && cur === applied.get(n)) return; if (!orig.has(n)) return; }
    var o = orig.get(n);
    if (!o || (applied.has(n) && cur !== applied.get(n) && cur.trim() !== (applied.get(n) || "").trim())) { o = cur; orig.set(n, o); applied.delete(n); }
    if (LANG === "ar") return;
    var k = norm(o); if (!AR.test(k)) return;
    if (NATIVE[k]) { if (applied.has(n)) { n.nodeValue = o; applied.delete(n); } return; }
    var t = fromDict(k);
    if (t) { setNode(n, o, t); return; }
    if (failed[k] >= 3) return;
    queue[k] = 1; if (!timer) timer = setTimeout(flush, 350);
  }
  function skip(el) { while (el) { if (el.nodeType === 1) { var tg = el.tagName; if (tg === "SCRIPT" || tg === "STYLE" || tg === "TEXTAREA" || tg === "NOSCRIPT" || el.id === "smTr" || el.id === "smNote") return true; } el = el.parentNode; } return false; }
  function walk(root) {
    if (!root || skip(root.nodeType === 1 ? root : root.parentNode)) return;
    if (root.nodeType === 3) { handleNode(root); return; }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, arr = [];
    while ((n = w.nextNode())) { if (!skip(n.parentNode)) arr.push(n); }
    arr.forEach(handleNode);
    if (root.querySelectorAll) root.querySelectorAll("[placeholder],[title],[alt],[aria-label]").forEach(attrs);
  }
  var AT = ["placeholder", "title", "alt", "aria-label"], aorig = new WeakMap();
  function attrs(el) {
    if (LANG === "ar" || skip(el)) return;
    AT.forEach(function (a) { var v = el.getAttribute(a); if (!v) return; var key = a; var m = aorig.get(el) || {}; if (m[a] === undefined) { if (!AR.test(v)) return; m[a] = v; aorig.set(el, m); }
      var t = fromDict(norm(m[a])); if (t && el.getAttribute(a) !== t) el.setAttribute(a, t); });
  }
  function replaceNames(s) { NAMES.forEach(function (p) { s = s.split(p[0]).join(p[1]); }); return s; }
  function flush() {
    timer = null; if (busy || LANG === "ar") return;
    var keys = Object.keys(queue); queue = {}; if (!keys.length) return;
    busy = true; var lang = LANG, batches = [];
    for (var i = 0; i < keys.length; i += 30) batches.push(keys.slice(i, i + 30));
    var idx = 0, live = 0;
    function spawn() { for (var q = 0; q < 5; q++) { live++; next(); } }
    (function () {})();
    function next() {
      if (idx >= batches.length || lang !== LANG) { live--; if (live <= 0) { busy = false; saveCache(lang); if (Object.keys(queue).length && !timer) timer = setTimeout(flush, 800); } return; }
      var b = batches[idx++];
      fetch(WORKER, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ to: lang, texts: b.map(replaceNames) }) })
        .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
          b.forEach(function (k, i) { var t = j && j.out && j.out[i]; if (t) cache[k] = t; else failed[k] = (failed[k] || 0) + 1; });
          walkAll(); next();
        }).catch(function () { b.forEach(function (k) { failed[k] = (failed[k] || 0) + 1; }); next(); });
    }
    spawn();
  }
  function loadBundle(l, done) {
    if (l === "ar" || bundle[l]) { if (done) done(); return; }
    try { fetch(BASE + "i18n/" + l + ".json?v=3").then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { bundle[l] = j || {}; if (done) done(); }).catch(function () { bundle[l] = {}; if (done) done(); }); } catch (e) { bundle[l] = {}; if (done) done(); }
  }
  function walkAll() { walk(document.body); try { var t = document.querySelector("title"); if (t && t.firstChild && t.firstChild.nodeType === 3) handleNode(t.firstChild); } catch (e) {} }
  function note() {
    var n = document.getElementById("smNote");
    if (LANG === "ar") { if (n) n.remove(); return; }
    if (!n) { n = document.createElement("div"); n.id = "smNote"; n.setAttribute("data-no-tr", ""); n.style.cssText = "position:fixed;bottom:6px;inset-inline-start:6px;z-index:99998;background:rgba(10,20,30,.85);color:#cfe;font:12px system-ui,sans-serif;padding:3px 10px;border-radius:999px;pointer-events:none"; document.body.appendChild(n); }
    n.textContent = "Machine translation";
  }
  function ui() {
    if (document.getElementById("smTr")) return;
    var d = document.createElement("div"); d.id = "smTr"; d.setAttribute("data-no-tr", ""); d.setAttribute("translate", "no"); d.className = "notranslate";
    d.style.cssText = "position:fixed;bottom:14px;right:12px;direction:ltr;z-index:2147483647;display:flex;align-items:center;gap:4px;background:#0f2530;color:#fff;border:1px solid #2aa6c8;border-radius:999px;padding:2px 8px;font:13px system-ui,sans-serif";
    var s = document.createElement("select"); s.setAttribute("translate", "no"); s.setAttribute("aria-label", "Language"); s.title = "Translate / ترجمة";
    s.style.cssText = "background:transparent;color:#fff;border:0;font:13px system-ui,sans-serif;max-width:120px";
    var o0 = document.createElement("option"); o0.disabled = true; o0.textContent = "🌐 Language"; s.appendChild(o0);
    Object.keys(L).forEach(function (k) { var o = document.createElement("option"); o.value = k; o.textContent = L[k]; o.style.color = "#000"; if (k === LANG) o.selected = true; s.appendChild(o); });
    s.onchange = function () { choose(s.value); };
    var lab = document.createElement("span"); lab.textContent = "🌐"; d.appendChild(lab); d.appendChild(s); document.body.appendChild(d);
  }
  function choose(l) {
    if (!L[l]) return; try { localStorage.setItem("orb-lang-chosen", "1"); } catch (e) {} save(l);
    if (typeof window.__setAppLang === "function") { try { window.__setAppLang(l); } catch (e) {} }
    if (true) { try { var u = new URL(location.href); u.searchParams.set("lang", l); location.href = u.toString(); } catch (e) { location.reload(); } return; }
    LANG = l; document.documentElement.lang = l; document.documentElement.dir = RTL[l] ? "rtl" : "ltr"; loadCache(l); failed = {};
    walkAll(); note(); loadBundle(l, function () { if (l === LANG) walkAll(); });
  }
  window.__smChoose = function (l) { if (!L[l]) return false; choose(l); return true; };
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]"); if (!a || LANG === "ar") return;
    try { var u = new URL(a.href, location.href); if (HOSTS.test(u.hostname) && !u.searchParams.get("lang")) { u.searchParams.set("lang", LANG); a.href = u.toString(); } } catch (x) {}
  }, true);
  function start() {
    ui(); loadCache(LANG); note();
    if (LANG !== "ar") { var fixDir = function () { document.documentElement.lang = LANG; document.documentElement.dir = RTL[LANG] ? "rtl" : "ltr"; }; fixDir(); setTimeout(fixDir, 300); setTimeout(fixDir, 1200); walkAll(); loadBundle(LANG, function () { fixDir(); walkAll(); }); }
    new MutationObserver(function (ms) { if (LANG === "ar") return; ms.forEach(function (m) { if (m.type === "characterData") handleNode(m.target); else m.addedNodes.forEach(function (n) { if (n.id !== "smTr" && n.id !== "smNote") walk(n); }); if (m.type === "attributes") attrs(m.target); }); })
      .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title", "alt", "aria-label"] });
  }
  window.__smLang = function () { return LANG; };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
