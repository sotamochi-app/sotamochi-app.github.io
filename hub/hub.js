/* Sotamochi Hub - client-side catalog, federated search, accessibility mode */
(function(){
"use strict";

var CATS = ["الكل","أدب وروايات","شعر","كتب","كتب صوتية","أغاني وموسيقى","كورسات","قوالب وتصميم","خطوط وأيقونات","برمجيات وأدوات","ألعاب","تلوين وأنشطة أطفال","ذوو الاحتياجات الخاصة","كبار السن","مناهج وأبحاث وتقارير","صور وفيديو وأنيميشن","طبخ","صحة","قرآن وتعليم ديني","مجلات"];

var ORDER = "mailto:sotamotchi@gmail.com?subject=";

var PRODUCTS = [
  { ours:true, code:"SMT-001", mark:"/brand/smt-marks/SMT-001-smt-mark.png", cat:"برمجيات وأدوات", name:"Sotamochi Home — صفحة بدايتك السحابية",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["رابط سحابي","خفيف ~160KB","يعمل على أي جهاز بمتصفح"], free:true,
    href:"https://sotamochi.pages.dev/home/", cta:"احصل عليه مجانًا",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><rect x="10" y="14" width="4" height="7"/></svg>',
    grad:"linear-gradient(135deg,#fdf1e3,#f5b98a)", cover:"سوتاموتشي هوم",
    kw:"home هوم صفحة بداية سحابية متصفح browser start page cloud"},
  { ours:true, code:"SMT-049", mark:"/brand/smt-marks/SMT-049-smt-mark.png", cat:"برمجيات وأدوات", name:"SMT Record · سيمتي تسجيل: مسجّل المحاضرات",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["رمز التطبيق SMT-APP-2612-0003-P","تسجيل 3 ساعات وأكثر","نص مكتوب وتلخيص وPDF","يعمل على جهازك","تجربة مجانية ٧ أيام"], trial:true,
    href:"https://sotamochi.pages.dev/smt-record/", cta:"جرّبه ٧ أيام مجانًا",
    icon:'<svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/></svg>',
    grad:"linear-gradient(135deg,#fde3e3,#f0a8a8)", cover:"سيمتي تسجيل",
    kw:"smt record تسجيل محاضرة محاضرات طلاب تفريغ نص تلخيص pdf lecture recorder transcript summary students"},
  { ours:true, code:"SMT-050", mark:"/brand/smt-marks/SMT-050-smt-mark.png", soon:true, cat:"برمجيات وأدوات", name:"نوت بوك — حجوزات فنادق وشقق",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["حجوزات فنادق وشقق","إدارة كاملة"],
    href:ORDER+encodeURIComponent("طلب: نوت بوك"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M8 11h2M8 15h2M14 7h2M14 11h2M14 15h2"/><path d="M10 21v-3h4v3"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f0c9a0)", cover:"نوت بوك",
    kw:"نوت بوك حجوزات فنادق شقق booking hotels notebook"},
  { ours:true, code:"SMT-051", mark:"/brand/smt-marks/SMT-051-smt-mark.png", soon:true, cat:"برمجيات وأدوات", name:"ويش ليست — حجوزات فنادق وشقق",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["حجوزات فنادق وشقق","إدارة كاملة"],
    href:ORDER+encodeURIComponent("طلب: ويش ليست"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M8 11h2M8 15h2M14 7h2M14 11h2M14 15h2"/><path d="M10 21v-3h4v3"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f0c9a0)", cover:"ويش ليست",
    kw:"ويش ليست حجوزات فنادق شقق booking hotels wish list"},
  { ours:true, code:"SMT-052", mark:"/brand/smt-marks/SMT-052-smt-mark.png", soon:true, cat:"برمجيات وأدوات", name:"وي وي — استفسارات الأعضاء",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["استبيان","نعم / لا / تعليق","رأي الأعضاء"],
    href:ORDER+encodeURIComponent("طلب: وي وي"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5l1.6 1.6L8.4 5.3"/><path d="M11.5 6.5H20"/><path d="M4 13l1.6 1.6 2.8-2.8"/><path d="M11.5 13H20"/><path d="M4 19.5l1.6 1.6 2.8-2.8"/><path d="M11.5 19.5H20"/></svg>',
    grad:"linear-gradient(135deg,#e3eefb,#a9c8ec)", cover:"وي وي",
    kw:"وي وي استبيان استفسارات اعضاء تصويت نعم لا تعليق survey poll wewe"},
  { ours:true, code:"SMT-053", mark:"/brand/smt-marks/SMT-053-smt-mark.png", cat:"قرآن وتعليم ديني", name:"بطاقات أذكار اليوم للأطفال (١٢ بطاقة)",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","أذكار اليوم كله","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات أذكار اليوم للأطفال — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-053/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13A8 8 0 1 1 11 4a6.5 6.5 0 0 0 9 9z"/><path d="M17 3l.7 1.8L19.5 5.5l-1.8.7L17 8l-.7-1.8-1.8-.7 1.8-.7z"/></svg>',
    grad:"linear-gradient(135deg,#f3ecd8,#e2cf9e)", cover:"أذكار اليوم",
    kw:"اذكار دعاء اطفال يومي نوم اكل منزل مسجد عطاس duas adhkar kids"},
  { ours:true, code:"SMT-054", try:"try/SMT-054/", mark:"/brand/smt-marks/SMT-054-smt-mark.png", cat:"تعليم اللغة الفرنسية", name:"فرنسي A1 (المستوى المبتدئ) — دليل دراسي + شرح صوتي من المعلم ماكس",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["DELF/DALF A1","PDF","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: فرنسي A1 — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M8 7h8M8 11h5"/></svg>',
    grad:"linear-gradient(135deg,#e8eef9,#c3d3ee)", cover:"فرنسي A1",
    kw:"فرنسي french delf dalf A1 تعلم لغة مستوى امتحان"},
  { ours:true, code:"SMT-055", try:"try/SMT-055/", mark:"/brand/smt-marks/SMT-055-smt-mark.png", cat:"تعليم اللغة الفرنسية", name:"فرنسي A2 (المستوى ما قبل المتوسط) — دليل دراسي + شرح صوتي من المعلم ماكس",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["DELF/DALF A2","PDF","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: فرنسي A2 — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M8 7h8M8 11h5"/></svg>',
    grad:"linear-gradient(135deg,#e8eef9,#c3d3ee)", cover:"فرنسي A2",
    kw:"فرنسي french delf dalf A2 تعلم لغة مستوى امتحان"},
  { ours:true, code:"SMT-056", try:"try/SMT-056/", mark:"/brand/smt-marks/SMT-056-smt-mark.png", cat:"تعليم اللغة الفرنسية", name:"فرنسي B1 (المستوى المتوسط) — دليل دراسي + شرح صوتي من المعلم ماكس",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["DELF/DALF B1","PDF","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: فرنسي B1 — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M8 7h8M8 11h5"/></svg>',
    grad:"linear-gradient(135deg,#e8eef9,#c3d3ee)", cover:"فرنسي B1",
    kw:"فرنسي french delf dalf B1 تعلم لغة مستوى امتحان"},
  { ours:true, code:"SMT-057", try:"try/SMT-057/", mark:"/brand/smt-marks/SMT-057-smt-mark.png", cat:"تعليم اللغة الفرنسية", name:"فرنسي B2 (المستوى فوق المتوسط) — دليل دراسي + شرح صوتي من المعلم ماكس",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["DELF/DALF B2","PDF","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: فرنسي B2 — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M8 7h8M8 11h5"/></svg>',
    grad:"linear-gradient(135deg,#e8eef9,#c3d3ee)", cover:"فرنسي B2",
    kw:"فرنسي french delf dalf B2 تعلم لغة مستوى امتحان"},
  { ours:true, code:"SMT-058", try:"try/SMT-058/", mark:"/brand/smt-marks/SMT-058-smt-mark.png", cat:"تعليم اللغة الفرنسية", name:"فرنسي C1 (المستوى المتقدم) — دليل دراسي + شرح صوتي من المعلم ماكس",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["DELF/DALF C1","PDF","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: فرنسي C1 — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M8 7h8M8 11h5"/></svg>',
    grad:"linear-gradient(135deg,#e8eef9,#c3d3ee)", cover:"فرنسي C1",
    kw:"فرنسي french delf dalf C1 تعلم لغة مستوى امتحان"},
  { ours:true, code:"SMT-059", try:"try/SMT-059/", mark:"/brand/smt-marks/SMT-059-smt-mark.png", cat:"تعليم اللغة الفرنسية", name:"فرنسي C2 (مستوى الإتقان) — دليل دراسي + شرح صوتي من المعلم ماكس",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["DELF/DALF C2","PDF","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: فرنسي C2 — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M8 7h8M8 11h5"/></svg>',
    grad:"linear-gradient(135deg,#e8eef9,#c3d3ee)", cover:"فرنسي C2",
    kw:"فرنسي french delf dalf C2 تعلم لغة مستوى امتحان"},
  { ours:true, code:"SMT-002", try:"try/SMT-002/", mark:"/brand/smt-marks/SMT-002-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"كتاب تلوين للأطفال — مغامرات الكوالا (٤–٨ سنوات)",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ صفحة تلوين","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: مغامرات الكوالا — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.6" stroke-linecap="round"><circle cx="5.5" cy="6.5" r="2.6"/><circle cx="18.5" cy="6.5" r="2.6"/><circle cx="12" cy="13" r="7"/><ellipse cx="12" cy="14.5" rx="2.2" ry="2.8" fill="#2d2a26"/><circle cx="9.3" cy="11" r="0.7" fill="#2d2a26"/><circle cx="14.7" cy="11" r="0.7" fill="#2d2a26"/></svg>',
    grad:"linear-gradient(135deg,#dff0fa,#a8d4f0)", cover:"مغامرات الكوالا",
    kw:"تلوين اطفال كوالا coloring kids koala"},
  { ours:true, code:"SMT-003", try:"try/SMT-003/", mark:"/brand/smt-marks/SMT-003-smt-mark.png", cat:"كبار السن", name:"كتاب تلوين لكبار السن — حديقة الذكريات",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["خطوط سميكة","تباين عالٍ","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: حديقة الذكريات — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-8"/><path d="M12 14c-4 0-6-2.5-6-6 1.5 0 2.5.5 3.5 1.5C9.5 6 10 3 12 3s2.5 3 2.5 6.5c1-1 2-1.5 3.5-1.5 0 3.5-2 6-6 6z"/><path d="M8 18c1.5-1 3-1 4 0"/></svg>',
    grad:"linear-gradient(135deg,#f3e6d3,#e3c9a3)", cover:"حديقة الذكريات",
    kw:"تلوين كبار السن elderly seniors coloring thick lines"},
  { ours:true, code:"SMT-004", try:"try/SMT-004/", mark:"/brand/smt-marks/SMT-004-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"صفحات تلوين لذوي الاحتياجات الخاصة — عالمي الهادئ",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["بنية متوقعة","بلا زحام بصري","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: عالمي الهادئ — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h4a2 2 0 1 1 4 0h4a1 1 0 0 1 1 1v4a2 2 0 1 1 0 4v4a1 1 0 0 1-1 1h-4a2 2 0 1 0-4 0H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/></svg>',
    grad:"linear-gradient(135deg,#e8f3e4,#c2dfc0)", cover:"عالمي الهادئ",
    kw:"احتياجات خاصة توحد special needs autism calm sensory"},
  { ours:true, code:"SMT-005", mark:"/brand/smt-marks/SMT-005-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"لوحات التواصل بالصور (AAC) — عبّر بلا كلام",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["توحد","نطق","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: لوحات التواصل بالصور (AAC) — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-005/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v10H8l-4 4z"/><circle cx="9" cy="10" r="1"/><circle cx="13" cy="10" r="1"/><circle cx="17" cy="10" r="1"/></svg>',
    grad:"linear-gradient(135deg,#e2eef9,#b3d0ec)", cover:"لوحات التواصل",
    kw:"توحد نطق تواصل صور aac autism speech nonverbal communication boards"},
  { ours:true, code:"SMT-006", mark:"/brand/smt-marks/SMT-006-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"قصص اجتماعية مصوّرة — مواقف الحياة اليومية",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["توحد","قصص مصورة","PDF","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: قصص اجتماعية مصوّرة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-006/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/><path d="M6 8h2M6 12h2M16 8h2M16 12h2"/></svg>',
    grad:"linear-gradient(135deg,#f3e6d3,#e3c9a3)", cover:"قصص اجتماعية",
    kw:"توحد قصص اجتماعية social stories autism daily life"},
  { ours:true, code:"SMT-007", mark:"/brand/smt-marks/SMT-007-smt-mark.png", soon:true, cat:"ذوو الاحتياجات الخاصة", name:"بطاقات لغة الإشارة العربية — الكلمات الأولى",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["سمع","إشارة","PDF","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات لغة الإشارة العربية — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5V5a1.5 1.5 0 0 1 3 0v5.5"/><path d="M14 11V6.5a1.5 1.5 0 0 1 3 0V13c0 4-2.5 7-5.5 7S7 17 6 14l-1.2-2.6c-.5-1.2.8-2.3 1.9-1.6L8 11"/></svg>',
    grad:"linear-gradient(135deg,#efe2f6,#d3b8e8)", cover:"لغة الإشارة",
    kw:"سمع صم اشارة hearing deaf sign language arabic cards"},
  { ours:true, code:"SMT-008", mark:"/brand/smt-marks/SMT-008-smt-mark.png", soon:true, cat:"ذوو الاحتياجات الخاصة", name:"دروس وقصص صوتية — اسمع وتعلّم",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["بصر","صوتيات","MP3","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: دروس وقصص صوتية — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h3l5 4V6l-5 4z"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M17.5 6.5a8 8 0 0 1 0 11"/></svg>',
    grad:"linear-gradient(135deg,#dff0fa,#a8d4f0)", cover:"دروس صوتية",
    kw:"بصر كفيف صوتي blind visual audio lessons mp3"},
  { ours:true, code:"SMT-009", mark:"/brand/smt-marks/SMT-009-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"صفحات قراءة بأسلوب عسر القراءة — حروف متباعدة واضحة",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["عسر القراءة","خلفية هادئة","PDF","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: صفحات قراءة بأسلوب عسر القراءة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-009/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h10M4 18h13"/><circle cx="19" cy="16" r="3"/><path d="M21 18.5 23 20.5"/></svg>',
    grad:"linear-gradient(135deg,#f6ecd8,#e8d3a8)", cover:"قراءة أسهل",
    kw:"عسر قراءة ديسلكسيا dyslexia reading spaced letters learning"},
  { ours:true, code:"SMT-010", mark:"/brand/smt-marks/SMT-010-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"بطاقات الروتين اليومي المصوّرة — خطوة بخطوة",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["روتين","استقلالية","PDF","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الروتين اليومي المصوّرة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-010/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h5"/><path d="M8 17h6"/></svg>',
    grad:"linear-gradient(135deg,#fbe4e4,#f2b8b8)", cover:"روتيني اليومي",
    kw:"داون اعاقة ذهنية روتين down syndrome intellectual routine steps cards"},
  { ours:true, code:"SMT-011", mark:"/brand/smt-marks/SMT-011-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"بطاقات المهام والتركيز — مهمة واحدة في كل مرة",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["انتباه","تنظيم","PDF","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات المهام والتركيز — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-011/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
    grad:"linear-gradient(135deg,#e8f3e4,#c2dfc0)", cover:"مهمة واحدة",
    kw:"فرط حركة تشتت انتباه adhd focus tasks timer cards"},
  { ours:true, code:"SMT-012", mark:"/brand/smt-marks/SMT-012-smt-mark.png", cat:"كبار السن", name:"بطاقات الذاكرة وألبوم الحكايات — تذكّر وشارك",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["ذاكرة","خطوط كبيرة","PDF","تجربة مجانية ٧ أيام"], trial:true, isa:false,
    href:ORDER+encodeURIComponent("طلب: بطاقات الذاكرة وألبوم الحكايات — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-012/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M3 17l5-4 4 3 5-4 4 3"/></svg>',
    grad:"linear-gradient(135deg,#f3e6d3,#e3c9a3)", cover:"بطاقات الذاكرة",
    kw:"كبار سن ذاكرة الزهايمر dementia memory elderly reminisce cards"},
  { ours:true, code:"SMT-013", mark:"/brand/smt-marks/SMT-013-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"بطاقات تعليم بأزرار كبيرة — لمسة واحدة تكفي",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["حركية","أهداف كبيرة","PDF","تجربة مجانية ٧ أيام"], trial:true, isa:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات تعليم بأزرار كبيرة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-013/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
    grad:"linear-gradient(135deg,#e2eef9,#b3d0ec)", cover:"لمسة واحدة",
    kw:"حركية شلل motor impairment big buttons one tap accessible"},
  { ours:true, code:"SMT-014", mark:"/brand/smt-marks/SMT-014-smt-mark.png", cat:"كبار السن", name:"ألغاز كلمات بخط كبير — للكبار وكبار السن",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["خط كبير","ألغاز","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: ألغاز كلمات بخط كبير — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-014/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
    grad:"linear-gradient(135deg,#fdf1e3,#f5b98a)", cover:"ألغاز بخط كبير",
    kw:"الغاز كلمات كبار سن خط كبير word search large print elderly seniors puzzle"},
  { ours:true, code:"SMT-015", mark:"/brand/smt-marks/SMT-015-smt-mark.png", cat:"كبار السن", name:"سودوكو بخط كبير — للكبار وكبار السن",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["خط كبير","سودوكو","حلول مرفقة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: سودوكو بخط كبير — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-015/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
    grad:"linear-gradient(135deg,#eef4fb,#a8c8ec)", cover:"سودوكو بخط كبير",
    kw:"سودوكو كبار سن خط كبير sudoku large print seniors puzzle"},
  { ours:true, code:"SMT-016", mark:"/brand/smt-marks/SMT-016-smt-mark.png", cat:"تواصل ولغة", name:"بطاقات المشاعر — للتواصل والتعبير",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٦ بطاقة","تواصل بديل","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات المشاعر — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-016/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
    grad:"linear-gradient(135deg,#fdeef0,#f2a7b3)", cover:"بطاقات المشاعر",
    kw:"مشاعر بطاقات تواصل تعبير توحد اطفال emotions feelings cards autism communication"},
  { ours:true, code:"SMT-017", mark:"/brand/smt-marks/SMT-017-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"بطاقات الأرقام والعد — من ١ إلى ٢٠",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٢٠ بطاقة","عد وتعداد","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الأرقام والعد — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-017/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.2"/><circle cx="12" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="6" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="6" cy="18" r="2.2"/></svg>',
    grad:"linear-gradient(135deg,#fdf6e3,#f2cf7a)", cover:"بطاقات الأرقام والعد",
    kw:"ارقام عد تعداد بطاقات اطفال رياضيات numbers counting cards kids math"},
  { ours:true, code:"SMT-018", mark:"/brand/smt-marks/SMT-018-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"صفحات تتبع الخطوط — استعداد للكتابة",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٣ صفحات تدريب","مهارات ما قبل الكتابة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: صفحات تتبع الخطوط — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-018/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17c2-6 4-6 6 0s4 6 6 0 4-6 6 0" stroke-dasharray="2.5 2.5"/><path d="M3 7h18" stroke-dasharray="2.5 2.5"/></svg>',
    grad:"linear-gradient(135deg,#eef8ee,#a9d3a9)", cover:"تتبع الخطوط",
    kw:"تتبع خطوط كتابة استعداد اطفال مهارات حركية tracing prewriting fine motor kids"},
  { ours:true, code:"SMT-019", mark:"/brand/smt-marks/SMT-019-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"بطاقات الأشكال والألوان",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٨ بطاقة","أشكال وألوان","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الأشكال والألوان — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-019/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4.5"/><rect x="13" y="13" width="8" height="8" rx="1"/><polygon points="17,4 21,11 13,11"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f0a07a)", cover:"الأشكال والألوان",
    kw:"اشكال الوان بطاقات اطفال shapes colors cards kids"},
  { ours:true, code:"SMT-020", mark:"/brand/smt-marks/SMT-020-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"بطاقات الأيام والفصول والطقس",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٧ بطاقة","أيام وفصول وطقس","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الأيام والفصول والطقس — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-020/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3"/><path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.5 3.5l1.5 1.5M11 11l1.5 1.5M3.5 12.5L5 11M11 5l1.5-1.5"/><path d="M13 18a4 4 0 0 1 8 0z"/></svg>',
    grad:"linear-gradient(135deg,#eef4fb,#9fc0e8)", cover:"الأيام والطقس",
    kw:"ايام اسبوع فصول طقس بطاقات اطفال days week seasons weather cards kids calendar"},
  { ours:true, code:"SMT-021", mark:"/brand/smt-marks/SMT-021-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"متاهات ممتعة — للأطفال",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٤ متاهات","حلول مرفقة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: متاهات ممتعة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-021/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z" fill="none"/><path d="M4 8h8M8 8v4h8M4 12h4M16 12v8M8 20v-4"/></svg>',
    grad:"linear-gradient(135deg,#f3eefe,#b9a3e3)", cover:"متاهات ممتعة",
    kw:"متاهات الغاز اطفال حلول mazes puzzles kids printable"},
  { ours:true, code:"SMT-022", mark:"/brand/smt-marks/SMT-022-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"بطاقات الأضداد",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة أزواج","مفردات","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الأضداد — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-022/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="12" r="4"/><circle cx="17" cy="12" r="2"/><path d="M12 5v3M12 16v3"/></svg>',
    grad:"linear-gradient(135deg,#fdeef6,#e2a3cc)", cover:"بطاقات الأضداد",
    kw:"اضداد عكس بطاقات مفردات اطفال opposites antonyms cards kids vocabulary"},
  { ours:true, code:"SMT-023", mark:"/brand/smt-marks/SMT-023-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"بطاقات الحروف العربية — مع تتبع",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٢٨ بطاقة","حروف وكلمات","تتبع للتدريب","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الحروف العربية — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-023/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16M6 20L12 5l6 15M8.5 13h7"/></svg>',
    grad:"linear-gradient(135deg,#eef8f6,#9fd0c4)", cover:"الحروف العربية",
    kw:"حروف عربية ابجدية بطاقات اطفال تتبع كتابة arabic alphabet letters cards tracing"},
  { ours:true, code:"SMT-024", mark:"/brand/smt-marks/SMT-024-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"بطاقات جدول الضرب — من ١ إلى ١٠",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٠ جداول","رياضيات","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات جدول الضرب — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-024/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/><rect x="3" y="3" width="18" height="18" rx="3" fill="none"/></svg>',
    grad:"linear-gradient(135deg,#fdf0e8,#f0b49a)", cover:"جدول الضرب",
    kw:"جدول ضرب رياضيات بطاقات اطفال multiplication times table cards kids math"},
  { ours:true, code:"SMT-025", mark:"/brand/smt-marks/SMT-025-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"لعبة الذاكرة — قصّ والعب",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٢٤ بطاقة","١٢ زوجًا","قص ولعب","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: لعبة الذاكرة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-025/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="8" rx="2" stroke-dasharray="3 2"/><rect x="13" y="4" width="8" height="8" rx="2"/><path d="M7 16h10M7 20h10"/></svg>',
    grad:"linear-gradient(135deg,#fdeee0,#e8a86f)", cover:"لعبة الذاكرة",
    kw:"ذاكرة لعبة تطابق بطاقات قص اطفال كبار memory match game pairs cards"},
  { ours:true, code:"SMT-026", mark:"/brand/smt-marks/SMT-026-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"صفحات تدريب الجمع والطرح",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٣ صفحات تدريب","حلول مرفقة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: صفحات تدريب الجمع والطرح — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-026/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
    grad:"linear-gradient(135deg,#eef6fd,#a3c8e8)", cover:"الجمع والطرح",
    kw:"جمع طرح رياضيات تدريب اوراق عمل اطفال addition subtraction worksheets kids math"},
  { ours:true, code:"SMT-027", mark:"/brand/smt-marks/SMT-027-smt-mark.png", cat:"كبار السن", name:"متاهات بخط كبير — للكبار وكبار السن",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٣ متاهات","خط كبير واضح","حلول مرفقة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: متاهات بخط كبير — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-027/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z" fill="none"/><path d="M4 9h9M13 9v6H8M13 15h7M8 15v5"/></svg>',
    grad:"linear-gradient(135deg,#fdf1e3,#e8b98a)", cover:"متاهات بخط كبير",
    kw:"متاهات كبار سن خط كبير mazes large print seniors elderly"},
  { ours:true, code:"SMT-028", mark:"/brand/smt-marks/SMT-028-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"جدول النجوم — مكافآت أسبوعية للأطفال",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["أسبوعان","٦ مهام يومية","تشجيع السلوك","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: جدول النجوم — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-028/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,2 14,8.5 21,8.5 15.5,12.7 17.5,19.5 12,15.3 6.5,19.5 8.5,12.7 3,8.5 10,8.5"/></svg>',
    grad:"linear-gradient(135deg,#fdf6e3,#f0d489)", cover:"جدول النجوم",
    kw:"نجوم مكافات جدول مهام سلوك اطفال stars reward chart kids behavior chores"},
  { ours:true, code:"SMT-029", mark:"/brand/smt-marks/SMT-029-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"بطاقات الفواكه والخضروات",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","مفردات مصورة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الفواكه والخضروات — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-029/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7"/><path d="M12 6q-1-3 2-4"/></svg>',
    grad:"linear-gradient(135deg,#eef8ee,#a9d3a9)", cover:"الفواكه والخضروات",
    kw:"فواكه خضروات بطاقات مفردات اطفال fruits vegetables cards kids vocabulary"},
  { ours:true, code:"SMT-030", mark:"/brand/smt-marks/SMT-030-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"ألغاز كلمات للأطفال",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٣ ألغاز","حلول مرفقة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: ألغاز كلمات للأطفال — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-030/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21"/></svg>',
    grad:"linear-gradient(135deg,#eef0fd,#a3abec)", cover:"ألغاز كلمات",
    kw:"الغاز كلمات بحث اطفال حلول word search kids puzzle arabic"},
  { ours:true, code:"SMT-031", mark:"/brand/smt-marks/SMT-031-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"لوحات ألعاب للطباعة — العب مع صديق",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٣ ألعاب ورقية","إكس-أو ونقاط وسباق","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: لوحات ألعاب للطباعة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-031/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 12h18M12 3v18"/></svg>',
    grad:"linear-gradient(135deg,#eef8f6,#8fc9bd)", cover:"لوحات ألعاب",
    kw:"العاب ورقية طباعة اطفال اكس او نقاط سباق نرد printable games board kids tic tac toe"},
  { ours:true, code:"SMT-032", mark:"/brand/smt-marks/SMT-032-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"صِل الكلمة بالصورة",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٣ صفحات تدريب","حلول مرفقة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: صِل الكلمة بالصورة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-032/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h6M4 12h6M4 18h6"/><path d="M14 6l6 6-6 6"/></svg>',
    grad:"linear-gradient(135deg,#fdf0e8,#e8b08a)", cover:"صِل الكلمة بالصورة",
    kw:"صل كلمة صورة تدريب مفردات اطفال matching word picture worksheet kids"},
  { ours:true, code:"SMT-033", mark:"/brand/smt-marks/SMT-033-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"صِل النقاط بالترتيب — واكتشف الرسمة",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٦ رسومات","ترقيم عربي","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: صِل النقاط بالترتيب — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-033/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="19" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="5" r="1.6"/><path d="M6.5 17.5l4-4M13.5 10.5l4-4" stroke-dasharray="2.5 2.5"/></svg>',
    grad:"linear-gradient(135deg,#fdeee0,#e8b07a)", cover:"صِل النقاط",
    kw:"صل نقاط ترتيب رسم تلوين اطفال connect dots drawing kids numbers"},
  { ours:true, code:"SMT-034", mark:"/brand/smt-marks/SMT-034-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"لوحة «أولاً ... ثم» + بطاقات الأنشطة",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["لوحة + ١٢ بطاقة","روتين بصري","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: لوحة أولاً ثم — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-034/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="7" height="12" rx="2"/><rect x="14" y="6" width="7" height="12" rx="2"/><path d="M10.5 12h3"/></svg>',
    grad:"linear-gradient(135deg,#eef4fb,#a8c0ec)", cover:"أولاً ... ثم",
    kw:"اولا ثم لوحة روتين بصري بطاقات انشطة توحد احتياجات first then board visual schedule autism"},
  { ours:true, code:"SMT-035", mark:"/brand/smt-marks/SMT-035-smt-mark.png", cat:"تعليم مبكر", name:"قصّ وصنّف الأشكال",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["قص ولصق","تصنيف الأشكال","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: قص وصنف الأشكال — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-035/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="9" r="4.5"/><rect x="12" y="13" width="8" height="8" rx="1"/></svg>',
    grad:"linear-gradient(135deg,#fff8e0,#f2d98c)", cover:"قصّ وصنّف",
    kw:"قص صنف اشكال دائرة مربع مثلث نجمة قص ولصق تدريب يدوي cut sort shapes scissor skills"},
  { ours:true, code:"SMT-036", mark:"/brand/smt-marks/SMT-036-smt-mark.png", cat:"تعليم مبكر", name:"بطاقات الحيوانات",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","رسوم SVG","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الحيوانات — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-036/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="6"/><path d="M7 9L5 5l4 2M17 9l2-4-4 2"/><circle cx="10" cy="12" r="0.8" fill="#2d2a26"/><circle cx="14" cy="12" r="0.8" fill="#2d2a26"/></svg>',
    grad:"linear-gradient(135deg,#f0f7e8,#c8e0a8)", cover:"بطاقات الحيوانات",
    kw:"بطاقات حيوانات قطة كلب ارنب اسد فيل زرافة حصان بقرة دجاجة سمكة طائر سلحفاة animal cards kids"},
  { ours:true, code:"SMT-037", mark:"/brand/smt-marks/SMT-037-smt-mark.png", cat:"خدمات الأعضاء", name:"خدمة صناعة الإعلانات للأعضاء",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["إعلان أول مجاني للأعضاء","نسخ وحملات أطول عند الطلب","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: خدمة صناعة الإعلانات — إعلاني المجاني + تجربة ٧ أيام"), cta:"اطلب إعلانك عبر البريد",
    try:"try/SMT-037/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10v4l2 .5V9.5z"/><path d="M5 9.5L18 5v14L5 14.5"/><path d="M18 8a4 4 0 0 1 0 8"/><path d="M8 15l1.5 5h2L10 15"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f2b48c)", cover:"إعلانك علينا",
    kw:"خدمة اعلانات اعضاء اعلان مجاني ترويج تسويق حملة ad creation service members free promo"},
  { ours:true, code:"SMT-038", mark:"/brand/smt-marks/SMT-038-smt-mark.png", cat:"تطوير ذاتي", name:"بطاقات الامتنان",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","كتابة يومية","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الامتنان — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-038/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21C7 16.5 3 13.2 3 8.8 3 5.9 5.2 4 7.6 4c1.8 0 3.4 1 4.4 2.6C13 5 14.6 4 16.4 4 18.8 4 21 5.9 21 8.8c0 4.4-4 7.7-9 12.2z"/></svg>',
    grad:"linear-gradient(135deg,#fdeaea,#f0b0a8)", cover:"بطاقات الامتنان",
    kw:"امتنان شكر بطاقات يوميات كتابة تطوير ذاتي gratitude cards journal"},
  { ours:true, code:"SMT-039", mark:"/brand/smt-marks/SMT-039-smt-mark.png", cat:"تعليم مبكر", name:"بطاقات المهن",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","رسوم SVG","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات المهن — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-039/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9l8-3.5L20 9l-8 3.5z"/><path d="M8 11v3.5c2.5 1.5 5.5 1.5 8 0V11"/><path d="M20 9v4"/></svg>',
    grad:"linear-gradient(135deg,#e8f0fb,#b8cdec)", cover:"بطاقات المهن",
    kw:"مهن وظائف معلم طبيب شرطي طباخ مزارع مهندس طيار ممرضة نجار رسام بائع سائق professions jobs cards kids"},
  { ours:true, code:"SMT-040", mark:"/brand/smt-marks/SMT-040-smt-mark.png", cat:"تعليم مبكر", name:"بطاقات وسائل المواصلات",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","رسوم SVG","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات وسائل المواصلات — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-040/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15l1.5-4c.5-1.5 1.5-2 3-2h7c1.5 0 2.5.5 3 2l1.5 4z"/><rect x="3" y="15" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="19" r="1.8"/><circle cx="16.5" cy="19" r="1.8"/></svg>',
    grad:"linear-gradient(135deg,#e3f2f8,#a8d4e8)", cover:"وسائل المواصلات",
    kw:"مواصلات سيارة حافلة قطار طائرة سفينة دراجة صاروخ غواصة شاحنة اسعاف اطفاء هليكوبتر transport vehicles cards kids"},
  { ours:true, code:"SMT-041", mark:"/brand/smt-marks/SMT-041-smt-mark.png", cat:"تعليم مبكر", name:"بطاقات أدوات المنزل",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","رسوم SVG","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات أدوات المنزل — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-041/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><rect x="10" y="14" width="4" height="6"/></svg>',
    grad:"linear-gradient(135deg,#f3ece2,#d8c4a8)", cover:"أدوات المنزل",
    kw:"ادوات منزل كرسي طاولة سرير مصباح باب نافذة كوب طبق ملعقة ساعة تلفاز هاتف household items cards kids"},
  { ours:true, code:"SMT-042", mark:"/brand/smt-marks/SMT-042-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"دومينو الأشكال — قصّ والعب",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٢١ قطعة","لعبة مطابقة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: دومينو الأشكال — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-042/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M5 12h14"/><circle cx="12" cy="7.5" r="2.2"/><rect x="9.8" y="14.8" width="4.4" height="4.4" rx="0.8"/></svg>',
    grad:"linear-gradient(135deg,#fdf3e3,#f2cf9c)", cover:"دومينو الأشكال",
    kw:"دومينو اشكال لعبة مطابقة قص والعب shapes domino game printable kids"},
  { ours:true, code:"SMT-043", mark:"/brand/smt-marks/SMT-043-smt-mark.png", cat:"كبار السن", name:"ماندالا للتلوين بخط سميك — للكبار وكبار السن",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٣ صفحات","خطوط سميكة واسعة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: ماندالا للتلوين بخط سميك — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-043/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/><path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21"/></svg>',
    grad:"linear-gradient(135deg,#f6e8f6,#dcb8e0)", cover:"ماندالا سميكة",
    kw:"ماندالا تلوين كبار سن خط سميك استرخاء mandala coloring seniors thick lines"},
  { ours:true, code:"SMT-044", mark:"/brand/smt-marks/SMT-044-smt-mark.png", cat:"تعليم مبكر", name:"بطاقات الملابس",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","رسوم SVG","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات الملابس — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-044/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L4 6.5l2 3 2-1.2V20h8V8.3l2 1.2 2-3L15 4c-1.8 1.4-4.2 1.4-6 0z"/></svg>',
    grad:"linear-gradient(135deg,#f0e8fb,#cdb8ec)", cover:"بطاقات الملابس",
    kw:"ملابس قميص بنطال فستان حذاء قبعة جوارب معطف نظارة حقيبة وشاح قفاز clothing cards kids"},
  { ours:true, code:"SMT-045", mark:"/brand/smt-marks/SMT-045-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"مخطط العادات الأسبوعي للأطفال",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٦ عادات × ٧ أيام","نجوم للتلوين","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: مخطط العادات الأسبوعي — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-045/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M3 9h18M8 4v4M16 4v4"/><polygon points="12,12 13,14 15.3,14.2 13.7,15.8 14,18 12,16.8 10,18 10.3,15.8 8.7,14.2 11,14"/></svg>',
    grad:"linear-gradient(135deg,#fff3e0,#f5c890)", cover:"عاداتي الأسبوعية",
    kw:"عادات اسبوعية اطفال مخطط نجوم مكافآت اسنان واجب قراءة weekly habits planner kids reward chart"},
  { ours:true, code:"SMT-046", mark:"/brand/smt-marks/SMT-046-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"لعبة أصوات الحيوانات",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٢٤ بطاقة","لعبة مطابقة","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: لعبة أصوات الحيوانات — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-046/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h3l5 4V5L7 9z"/><path d="M15 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
    grad:"linear-gradient(135deg,#fef0e0,#f5c090)", cover:"أصوات الحيوانات",
    kw:"اصوات حيوانات مواء نباح زئير خوار صهيل لعبة مطابقة animal sounds matching game kids"},
  { ours:true, code:"SMT-047", mark:"/brand/smt-marks/SMT-047-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"سلسلة الكلمات — لغز حروف",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["٣ سلاسل × ٨ كلمات","مع الحلول","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: سلسلة الكلمات — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-047/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="7" height="7" rx="1.5"/><rect x="14" y="12" width="7" height="7" rx="1.5"/><path d="M10 8.5h6a2 2 0 0 1 2 2V12"/></svg>',
    grad:"linear-gradient(135deg,#e8f6ef,#a8dcc0)", cover:"سلسلة الكلمات",
    kw:"سلسلة كلمات لغز حروف كلمة تبدأ باخر حرف word chain puzzle arabic kids"},
  { ours:true, code:"SMT-048", mark:"/brand/smt-marks/SMT-048-smt-mark.png", cat:"تعليم مبكر", name:"بطاقات أدوات المدرسة",
    seller:"من منتجات سوتا موتشي", source:"sotamotchi@gmail.com",
    tags:["١٢ بطاقة","رسوم SVG","PDF للطباعة","تجربة مجانية ٧ أيام"], trial:true,
    href:ORDER+encodeURIComponent("طلب: بطاقات أدوات المدرسة — تجربة مجانية ٧ أيام"), cta:"اطلب عبر البريد",
    try:"try/SMT-048/",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17L14 7c1.5-1.5 3-1.5 4 0s1.5 2.5 0 4L8 21l-5 1z"/><path d="M13 8l3 3"/></svg>',
    grad:"linear-gradient(135deg,#e8f0fa,#b0c8ec)", cover:"أدوات المدرسة",
    kw:"ادوات مدرسة قلم مسطرة ممحاة مقلمة حقيبة دفتر مقص صمغ الوان حاسبة كتاب خريطة school supplies cards kids"},
  { ours:false, code:"MKT-001", mark:"/brand/smt-marks/MKT-001-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"بطاقات تعليم الحروف للأطفال",
    seller:"متجر الأمل للتعليم", source:"سوتاموتشي هب",
    tags:["عينة عند الطلب عبر البريد","تعليمي","PDF"],
    href:ORDER+encodeURIComponent("طلب: بطاقات تعليم الحروف للأطفال"), cta:"اطلب عبر البريد",
    icon:'<svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><text x="12" y="16" font-size="10" font-weight="800" fill="#2d2a26" stroke="none" text-anchor="middle" font-family="Arial">أ ب</text></svg>',
    grad:"linear-gradient(135deg,#efe2f6,#d3b8e8)", cover:"بطاقات الحروف",
    kw:"حروف اطفال تعليم alphabet letters kids"},
  { ours:false, code:"MKT-002", mark:"/brand/smt-marks/MKT-002-smt-mark.png", cat:"تلوين وأنشطة أطفال", name:"كراسة أنشطة فنية للروضة",
    seller:"استوديو نور للتصميم", source:"سوتاموتشي هب",
    tags:["عينة عند الطلب عبر البريد","أنشطة","PDF"],
    href:ORDER+encodeURIComponent("طلب: كراسة أنشطة فنية للروضة"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-.5-1.5-.5-2.5S14.5 15 16 15h2a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="7.5" cy="10.5" r="1.1" fill="#2d2a26"/><circle cx="11" cy="7" r="1.1" fill="#2d2a26"/><circle cx="15.5" cy="9" r="1.1" fill="#2d2a26"/></svg>',
    grad:"linear-gradient(135deg,#fbe4e4,#f2b8b8)", cover:"فنون صغيرة",
    kw:"انشطة فنية روضة kindergarten art activities"},
  { ours:false, code:"MKT-003", mark:"/brand/smt-marks/MKT-003-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"بطاقات تواصل بصري لذوي التوحد",
    seller:"مركز خطوة للتأهيل", source:"سوتاموتشي هب",
    tags:["عينة عند الطلب عبر البريد","احتياجات خاصة","PDF"],
    href:ORDER+encodeURIComponent("طلب: بطاقات تواصل بصري"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11.5V6a1.5 1.5 0 0 1 3 0v4"/><path d="M10 10V4.5a1.5 1.5 0 0 1 3 0V10"/><path d="M13 10.5V6a1.5 1.5 0 0 1 3 0v6.5c0 4-2.5 7-5.5 7S6 17 5 14l-1.2-2.6c-.5-1.2.8-2.3 1.9-1.6L7 11"/></svg>',
    grad:"linear-gradient(135deg,#e2eef9,#b3d0ec)", cover:"تواصل بصري",
    kw:"تواصل بصري توحد pecs communication cards autism"},
  { ours:false, code:"MKT-004", mark:"/brand/smt-marks/MKT-004-smt-mark.png", cat:"كتب صوتية", name:"كتاب قصص صوتي قبل النوم",
    seller:"دار حكايات للنشر", source:"سوتاموتشي هب",
    tags:["عينة عند الطلب عبر البريد","كتاب صوتي","MP3"],
    href:ORDER+encodeURIComponent("طلب: كتاب قصص صوتي قبل النوم"), cta:"اطلب عبر البريد",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4a8 8 0 0 0-8 3 8 8 0 0 0-8-3v15a8 8 0 0 1 8-3 8 8 0 0 1 8 3z"/><path d="M12 7v12"/></svg>',
    grad:"linear-gradient(135deg,#f6ecd8,#e8d3a8)", cover:"قصص قبل النوم",
    kw:"قصص صوتي نوم اطفال audiobook bedtime stories"},
  { ours:true, code:"MKT-005", mark:"/brand/smt-marks/MKT-005-smt-mark.png", cat:"برمجيات وأدوات", name:"حزمة أوامر SMT لأصحاب المشاريع",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/ai-prompt-pack/", cta:"افتح المنتج",
    try:"try/MKT-005/", rate:"ai-prompt-pack",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e6f0fb,#b5cff0)", cover:"حزمة أوامر SMT لأصحاب المشاريع",
    kw:"small-business smt prompt pack ai prompt pack حزمة أوامر SMT لأصحاب المشاريع"},
  { ours:true, code:"MKT-006", mark:"/brand/smt-marks/MKT-006-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"لوحات التواصل بالعربية (البيت والمدرسة والعيادة)",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/arabic-communication-boards/", cta:"افتح المنتج",
    try:"try/MKT-006/", rate:"arabic-communication-boards",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f0c9a0)", cover:"لوحات التواصل بالعربية",
    kw:"arabic communication boards (home, school, clinic) arabic communication boards لوحات التواصل بالعربية (البيت والمدرسة والعيادة)"},
  { ours:true, code:"MKT-007", soon:true, mark:"/brand/smt-marks/MKT-007-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"صوتيات الهدوء: تنفس واستراحات حسية",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/calm-down-audio/", cta:"افتح المنتج", rate:"calm-down-audio",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e8f3e4,#bfe0bf)", cover:"صوتيات الهدوء",
    kw:"calm-down audio: breathing and sensory breaks calm down audio صوتيات الهدوء: تنفس واستراحات حسية"},
  { ours:true, code:"MKT-008", mark:"/brand/smt-marks/MKT-008-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"سجل المرافق اليومي وحزمة الروتين مع تنبيهات صوتية",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/caregiver-log-routine/", cta:"افتح المنتج",
    try:"try/MKT-008/", rate:"caregiver-log-routine",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#f1e8f8,#d6bfe9)", cover:"سجل المرافق اليومي وحزمة الروتين مع تنبيهات صوتية",
    kw:"caregiver daily log and routine pack with audio prompts caregiver log routine سجل المرافق اليومي وحزمة الروتين مع تنبيهات صوتية"},
  { ours:true, code:"MKT-009", soon:true, mark:"/brand/smt-marks/MKT-009-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"الذهاب إلى الطبيب أو طبيب الأسنان: قصة صوتية",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/doctor-dentist-story/", cta:"افتح المنتج", rate:"doctor-dentist-story",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e6f0fb,#b5cff0)", cover:"الذهاب إلى الطبيب أو طبيب الأسنان",
    kw:"going to the doctor or dentist: audio story doctor dentist story الذهاب إلى الطبيب أو طبيب الأسنان: قصة صوتية"},
  { ours:true, code:"MKT-010", soon:true, mark:"/brand/smt-marks/MKT-010-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"حزمة قراءة مناسبة لعسر القراءة مع صوت",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/dyslexia-friendly-reading/", cta:"افتح المنتج", rate:"dyslexia-friendly-reading",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f0c9a0)", cover:"حزمة قراءة مناسبة لعسر القراءة مع صوت",
    kw:"dyslexia-friendly reading pack with audio dyslexia friendly reading حزمة قراءة مناسبة لعسر القراءة مع صوت"},
  { ours:true, code:"MKT-011", mark:"/brand/smt-marks/MKT-011-smt-mark.png", cat:"كبار السن", name:"دليل الهاتف السهل: المكالمات والفيديو والرسائل",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/easy-phone-guide/", cta:"افتح المنتج",
    try:"try/MKT-011/", rate:"easy-phone-guide",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e8f3e4,#bfe0bf)", cover:"دليل الهاتف السهل",
    kw:"easy phone guide: calls, video, messages easy phone guide دليل الهاتف السهل: المكالمات والفيديو والرسائل"},
  { ours:true, code:"MKT-012", mark:"/brand/smt-marks/MKT-012-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"لوحة أولاً-ثم وبطاقات الاختيار + دليل صوتي للكبار",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/first-then-choice-cards/", cta:"افتح المنتج",
    try:"try/MKT-012/", rate:"first-then-choice-cards",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#f1e8f8,#d6bfe9)", cover:"لوحة أولاً-ثم وبطاقات الاختيار",
    kw:"first-then board and choice cards + audio guide for adults first then choice cards لوحة أولاً-ثم وبطاقات الاختيار + دليل صوتي للكبار"},
  { ours:true, code:"MKT-013", mark:"/brand/smt-marks/MKT-013-smt-mark.png", cat:"برمجيات وأدوات", name:"مخطط المشروع المنزلي",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/home-business-planner/", cta:"افتح المنتج",
    try:"try/MKT-013/", rate:"home-business-planner",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e6f0fb,#b5cff0)", cover:"مخطط المشروع المنزلي",
    kw:"home business planner home business planner مخطط المشروع المنزلي"},
  { ours:true, code:"MKT-014", soon:true, mark:"/brand/smt-marks/MKT-014-smt-mark.png", cat:"كبار السن", name:"قصص قصيرة بخط كبير مع صوت لكبار السن",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/large-print-stories-audio/", cta:"افتح المنتج", rate:"large-print-stories-audio",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f0c9a0)", cover:"قصص قصيرة بخط كبير مع صوت لكبار السن",
    kw:"large-print short stories with audio for seniors large print stories audio قصص قصيرة بخط كبير مع صوت لكبار السن"},
  { ours:true, code:"MKT-015", mark:"/brand/smt-marks/MKT-015-smt-mark.png", cat:"برمجيات وأدوات", name:"قائمة الإطلاق على 20 موقعًا",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/launch-20-platforms/", cta:"افتح المنتج",
    try:"try/MKT-015/", rate:"launch-20-platforms",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e8f3e4,#bfe0bf)", cover:"قائمة الإطلاق على 20 موقعًا",
    kw:"launch on 20 sites checklist launch 20 platforms قائمة الإطلاق على 20 موقعًا"},
  { ours:true, code:"MKT-016", soon:true, mark:"/brand/smt-marks/MKT-016-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"روتيني الصباحي: قصة اجتماعية صوتية",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/my-morning-routine/", cta:"افتح المنتج", rate:"my-morning-routine",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#f1e8f8,#d6bfe9)", cover:"روتيني الصباحي",
    kw:"my morning routine: audio social story my morning routine روتيني الصباحي: قصة اجتماعية صوتية"},
  { ours:true, code:"MKT-017", mark:"/brand/smt-marks/MKT-017-smt-mark.png", cat:"برمجيات وأدوات", name:"شركة من شخص واحد بأدوات SMT",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/one-person-company-ai/", cta:"افتح المنتج",
    try:"try/MKT-017/", rate:"one-person-company-ai",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e6f0fb,#b5cff0)", cover:"شركة من شخص واحد بأدوات SMT",
    kw:"one-person company with smt tools one person company ai شركة من شخص واحد بأدوات SMT"},
  { ours:true, code:"MKT-018", mark:"/brand/smt-marks/MKT-018-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"دليل اليوم المدرسي: ماذا يحدث بعد ذلك",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/school-day-guide/", cta:"افتح المنتج",
    try:"try/MKT-018/", rate:"school-day-guide",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f0c9a0)", cover:"دليل اليوم المدرسي",
    kw:"school day guide: what happens next school day guide دليل اليوم المدرسي: ماذا يحدث بعد ذلك"},
  { ours:true, code:"MKT-019", mark:"/brand/smt-marks/MKT-019-smt-mark.png", cat:"برمجيات وأدوات", name:"دليل البيع أونلاين في منطقتك",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/sell-online-region/", cta:"افتح المنتج",
    try:"try/MKT-019/", rate:"sell-online-region",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e8f3e4,#bfe0bf)", cover:"دليل البيع أونلاين في منطقتك",
    kw:"sell online in your region sell online region دليل البيع أونلاين في منطقتك"},
  { ours:true, code:"MKT-020", mark:"/brand/smt-marks/MKT-020-smt-mark.png", cat:"صور وفيديو وأنيميشن", name:"حزمة سيناريوهات الفيديو القصير",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/short-video-scripts-30/", cta:"افتح المنتج",
    try:"try/MKT-020/", rate:"short-video-scripts-30",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#f1e8f8,#d6bfe9)", cover:"حزمة سيناريوهات الفيديو القصير",
    kw:"short-video script kit short video scripts 30 حزمة سيناريوهات الفيديو القصير"},
  { ours:true, code:"MKT-021", mark:"/brand/smt-marks/MKT-021-smt-mark.png", cat:"قوالب وتصميم", name:"100 قالب منشور",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/social-post-templates-100/", cta:"افتح المنتج",
    try:"try/MKT-021/", rate:"social-post-templates-100",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e6f0fb,#b5cff0)", cover:"100 قالب منشور",
    kw:"100 social post templates social post templates 100 100 قالب منشور"},
  { ours:true, code:"MKT-022", mark:"/brand/smt-marks/MKT-022-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"بداية الاستقلال: أدلة بصرية للمهارات الحياتية",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/starting-independence/", cta:"افتح المنتج",
    try:"try/MKT-022/", rate:"starting-independence",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#fdeee3,#f0c9a0)", cover:"بداية الاستقلال",
    kw:"starting independence: life-skills visual guides starting independence بداية الاستقلال: أدلة بصرية للمهارات الحياتية"},
  { ours:true, code:"MKT-023", mark:"/brand/smt-marks/MKT-023-smt-mark.png", cat:"ذوو الاحتياجات الخاصة", name:"نصوص اجتماعية للعمل: المقابلات والاجتماعات وطلب المساعدة",
    seller:"من منتجات سوتا موتشي", source:"sotamochi.pages.dev",
    tags:["منتج رقمي"],
    href:"/products/workplace-social-scripts/", cta:"افتح المنتج",
    try:"try/MKT-023/", rate:"workplace-social-scripts",
    icon:'<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    grad:"linear-gradient(135deg,#e8f3e4,#bfe0bf)", cover:"نصوص اجتماعية للعمل",
    kw:"workplace social scripts: interviews, meetings, asking for help workplace social scripts نصوص اجتماعية للعمل: المقابلات والاجتماعات وطلب المساعدة"}
];

/* Portfolio (سابقة أعمال): REAL work only */
var PORTFOLIO = [
  { name:"Sotamochi Home — صفحة البداية السحابية", what:"صفحة بداية سحابية خفيفة (~160KB) تعمل على أي جهاز فيه متصفح، منشورة وتعمل الآن.",
    href:"https://sotamochi.pages.dev/home/", linkText:"افتح الصفحة",
    grad:"linear-gradient(135deg,#fdf1e3,#f5b98a)",
    icon:'<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><rect x="10" y="14" width="4" height="7"/></svg>'},
  { name:"متجر Sotamochi Home على itch.io", what:"صفحة منتج منشورة ومتاحة للتحميل المجاني على منصة itch.io العالمية.",
    href:"https://sotamochi.itch.io/sotamochi-home", linkText:"افتح المتجر",
    grad:"linear-gradient(135deg,#fbe4e4,#f2b8b8)",
    icon:'<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8 6 3h12l2 5"/><path d="M4 8h16v11H4z"/><path d="M9 12h6"/></svg>'},
  { name:"متجر Sotamochi Home على Payhip", what:"صفحة منتج منشورة ومتاحة للتحميل المجاني على منصة Payhip العالمية.",
    href:"https://payhip.com/b/KCRSO", linkText:"افتح المتجر",
    grad:"linear-gradient(135deg,#dff0fa,#a8d4f0)",
    icon:'<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2d2a26" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 4h2l2.4 11h10.4l2-8H7"/></svg>'}
];


/* Order form: every product, no exception. Static site: the completed form opens the buyer's mail app addressed to sotamotchi@gmail.com with all order data prefilled. */
function orderForm(p){
  var ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:20px;';
  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:16px;max-width:460px;width:100%;padding:26px 28px;direction:rtl;font-family:inherit;';
  box.innerHTML =
    (p.mark ? '<div style="text-align:center;margin-bottom:12px"><img src="'+p.mark+'" alt="SMT mark '+p.code+'" style="width:150px;border-radius:10px"></div>' : '')
    + '<h3 style="font-size:19px;font-weight:800;margin-bottom:4px">طلب منتج</h3>'
    + '<div style="font-size:13.5px;color:#8a7f72;margin-bottom:16px">'+p.name+(p.code?' · <span style="direction:ltr;display:inline-block">'+p.code+'</span>':'')+'</div>'
    + '<label style="font-size:13px;font-weight:700;display:block;margin-bottom:4px">الاسم</label>'
    + '<input id="of-name" style="width:100%;border:1.5px solid #d8c4ac;border-radius:8px;padding:10px;font-size:14px;margin-bottom:12px">'
    + '<label style="font-size:13px;font-weight:700;display:block;margin-bottom:4px">البريد الإلكتروني</label>'
    + '<input id="of-email" type="email" style="width:100%;border:1.5px solid #d8c4ac;border-radius:8px;padding:10px;font-size:14px;margin-bottom:12px">'
    + '<label style="font-size:13px;font-weight:700;display:block;margin-bottom:4px">الدولة</label>'
    + '<input id="of-country" style="width:100%;border:1.5px solid #d8c4ac;border-radius:8px;padding:10px;font-size:14px;margin-bottom:12px">'
    + '<label style="font-size:13px;font-weight:700;display:block;margin-bottom:4px">ملاحظات (اختياري)</label>'
    + '<textarea id="of-notes" rows="2" style="width:100%;border:1.5px solid #d8c4ac;border-radius:8px;padding:10px;font-size:14px;margin-bottom:16px"></textarea>'
    + '<div style="display:flex;gap:10px">'
    + '<button id="of-send" style="flex:1;background:#2d2a26;color:#f5a25d;border:0;border-radius:10px;padding:13px;font-size:16px;font-weight:800;cursor:pointer">طلب</button>'
    + '<button id="of-cancel" style="border:1.5px solid #d8c4ac;background:#fff;border-radius:10px;padding:13px 20px;font-size:14px;font-weight:700;cursor:pointer">إلغاء</button>'
    + '</div>'
    + '<div style="font-size:11.5px;color:#8a7f72;margin-top:12px">يصل طلبك إلينا عبر البريد، ونرد عليك بالتسليم والتجربة المجانية ٧ أيام.</div>';
  ov.appendChild(box);
  document.body.appendChild(ov);
  function close(){ document.body.removeChild(ov); }
  ov.addEventListener('click', function(e){ if(e.target===ov) close(); });
  box.querySelector('#of-cancel').onclick = close;
  box.querySelector('#of-send').onclick = function(){
    var name = box.querySelector('#of-name').value.trim();
    var email = box.querySelector('#of-email').value.trim();
    var country = box.querySelector('#of-country').value.trim();
    var notes = box.querySelector('#of-notes').value.trim();
    var body = 'طلب منتج من سوتاموتشي هب\n\nالمنتج: '+p.name+(p.code?'\nكود المنتج: '+p.code:'')
      + '\n\nالاسم: '+name+'\nالبريد: '+email+'\nالدولة: '+country+(notes?'\nملاحظات: '+notes:'');
    window.location.href = 'mailto:sotamotchi@gmail.com?subject='+encodeURIComponent('طلب: '+p.name+(p.code?' ('+p.code+')':''))+'&body='+encodeURIComponent(body);
    close();
  };
}

var ISA_SVG='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1b5e20" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.2" r="1.9" fill="#1b5e20" stroke="none"/><path d="M13 7v5h5l2.5 5.5"/><path d="M13 9.5h4"/><path d="M15.8 15.4a4.6 4.6 0 1 1-6-5.2"/></svg>';
var AUD={sn:{src:"/assets/badges/special-needs.svg",ar:"ذوو الاحتياجات الخاصة",en:"Special needs"},el:{src:"/assets/badges/elderly.svg",ar:"كبار السن",en:"Elderly"},mb:{src:"/assets/badges/members.svg",ar:"الأعضاء",en:"Members"}};
function audOf(p){var a=[];var t=(p.cat||'')+' '+(p.kw||'')+' '+(p.name||'');
  if(p.isa||/ذوو الاحتياجات|ذوي الاحتياجات/.test(p.cat||''))a.push('sn');
  if(/كبار السن/.test(p.cat||'')||/كبار السن/.test(p.name||''))a.push('el');
  if(/خدمات الأعضاء/.test(p.cat||'')||/الأعضاء/.test(p.name||''))a.push('mb');
  return a}
function audHtml(p){var a=audOf(p);if(!a.length)return '';return '<div class="aud">'+a.map(function(k){var o=AUD[k];return '<span class="audb"><img src="'+o.src+'" alt="" width="34" height="34"><span>'+o.ar+'</span></span>'}).join('')+'</div>'}
function card(p){
  var trial = p.trial ? '<span class="ctag" style="background:#e8f3e4;color:#2d4a2d">تجربة مجانية ٧ أيام</span>' : '';
  var tags = p.tags.filter(function(t){return t.indexOf("تجربة")!==0;}).map(function(t){return '<span class="ctag">'+t+'</span>';}).join('') + trial;
  var idx = PRODUCTS.indexOf(p);
  var isLink = p.href && p.href.indexOf('mailto:')!==0 && p.href.indexOf(ORDER)!==0;
  var abs = isLink ? (p.href.charAt(0)==='/' ? 'https://sotamochi.pages.dev'+p.href : p.href) : '';
  var markBox = p.mark ? '<div class="cmark"><img src="'+p.mark+'" alt="SMT mark '+p.code+'" loading="lazy"></div>' : '';
  var rate = (p.rate||p.code||p.name) ? '<div class="st" role="radiogroup" aria-label="تقييم" data-rate="'+(p.rate||p.code||String(p.name).trim().toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60))+'"><button type="button" data-s="1" aria-label="1">★</button><button type="button" data-s="2" aria-label="2">★</button><button type="button" data-s="3" aria-label="3">★</button><button type="button" data-s="4" aria-label="4">★</button><button type="button" data-s="5" aria-label="5">★</button></div><div class="ok" aria-live="polite"></div>' : '';
  var btn = p.soon ? '<div class="cbtn" style="background:#6b645b;color:#fff;cursor:default">قريبًا</div>'
    : isLink ? '<a class="cbtn '+(p.free?'free':'')+'" href="'+p.href+'">'+p.cta+'</a>'
    : '<button class="cbtn '+(p.free?'free':'')+'" style="border:0;font-family:inherit" data-order="'+idx+'">طلب</button>';
  var urlLine = isLink ? '<a class="curl" dir="ltr" href="'+p.href+'">'+abs+'</a>' : '';
  return '<article class="card" data-cat="'+p.cat+'" id="'+(p.code||'')+'">'
    + '<div class="cover" style="background:'+p.grad+'"><div class="big">'+p.icon+'</div>'
    + (p.isa ? '<div style="position:absolute;top:10px;left:10px;background:#fff;border-radius:8px;padding:4px">'+ISA_SVG+'</div>' : '')
    + '<div class="ct">'+p.cover+'</div></div>'
    + '<div class="cbody"><div class="cname">'+p.name+'</div>'
    + '<div class="cseller '+(p.ours?'ours':'ext')+'">'+p.seller+'</div>'
    + (p.code ? '<span class="ccode" dir="ltr">'+p.code+'</span>' : '')
    + audHtml(p)
    + markBox
    + '<div class="csource">'+p.source+'</div>'
    + '<div class="ctags">'+tags+'</div>'
    + (p.try ? '<a class="cbtn tryit" style="background:#fff;color:#0e7c66;border:2px solid #0e7c66;margin-bottom:8px" href="/hub/'+p.try+'">جرّبها أولاً</a>' : '')
    + urlLine + rate + btn + '</div></article>';
}

function codeKey(p){var m=/^([A-Z]+)-(\d+)/.exec(p.code||'');return (m&&m[1]==='SMT'?0:1)*100000+(m?+m[2]:99999)}
PRODUCTS.sort(function(a,b){return codeKey(a)-codeKey(b)});
function render(list){
  document.getElementById('oursGrid').innerHTML = list.map(card).join('');
  document.getElementById('oursSection').style.display = list.length ? '' : 'none';
  var es=document.getElementById('extSection'); if(es) es.style.display='none';
  var cnt=document.getElementById('prodCount'); if(cnt) cnt.textContent=list.length;
  document.getElementById('noresult').style.display = list.length ? 'none' : 'block';
  var btns = document.querySelectorAll('[data-order]');
  for (var i=0;i<btns.length;i++) btns[i].onclick = function(){ orderForm(PRODUCTS[+this.getAttribute('data-order')]); };
  initRatings();
}
var RATE_EP='https://sota-leads.safwatbenali.workers.dev/lead';
function initRatings(){ if(window.sotaRate){try{window.sotaRate.refresh()}catch(e){}} return;
  [].forEach.call(document.querySelectorAll('.st[data-rate]'),function(st){
    var id=st.getAttribute('data-rate'),k='smx-r-'+id,ok=st.parentNode.querySelector('.ok'),bs=st.querySelectorAll('button');
    function paint(n){[].forEach.call(bs,function(b){b.classList.toggle('on',+b.getAttribute('data-s')<=n)})}
    var prev=0;try{prev=+localStorage.getItem(k)||0}catch(e){}
    if(prev){paint(prev);ok.textContent='تم تسجيل تقييمك. شكرا لك.'}
    [].forEach.call(bs,function(b){b.onclick=function(){
      var n=+b.getAttribute('data-s');try{if(localStorage.getItem(k))return}catch(e){}
      paint(n);ok.textContent='جارٍ الإرسال...';
      fetch(RATE_EP,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:'',contact:'',hp:'',page:location.host+location.pathname,product:'feedback',type:'rating',message:'gallery rating product='+id+' stars='+n})}).then(function(r){
        if(r.ok){try{localStorage.setItem(k,String(n))}catch(e){}ok.textContent='تم تسجيل تقييمك. شكرا لك.'}
        else{paint(0);ok.textContent=r.status==429?'محاولات كثيرة، جرّب لاحقا.':'تعذر الإرسال.'}
      }).catch(function(){paint(0);ok.textContent='تعذر الإرسال.'})
    }})
  });
}

var state = { cat:"الكل", q:"" };
function apply(){
  var q = state.q.trim().toLowerCase();
  var list = PRODUCTS.filter(function(p){
    if (state.cat !== "الكل" && p.cat !== state.cat) return false;
    if (!q) return true;
    return (p.name+" "+p.seller+" "+p.kw+" "+p.cat).toLowerCase().indexOf(q) !== -1;
  });
  render(list);
}

/* Category chips */
var catsEl = document.getElementById('cats');
CATS.forEach(function(c){
  var b = document.createElement('button');
  b.className = 'chip' + (c==="الكل" ? ' active' : '');
  b.textContent = c;
  b.onclick = function(){
    state.cat = c;
    var chips = catsEl.querySelectorAll('.chip');
    for (var i=0;i<chips.length;i++) chips[i].classList.remove('active');
    b.classList.add('active');
    apply();
  };
  catsEl.appendChild(b);
});

/* Search */
var qEl = document.getElementById('q');
document.getElementById('smtF').addEventListener('submit', function(e){
  e.preventDefault(); state.q = qEl.value; apply();
});
qEl.addEventListener('input', function(){ state.q = qEl.value; apply(); });

/* Voice search (Web Speech API, any language the browser supports) */
var mic = document.getElementById('micBtn');
var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SR) { mic.style.display = 'none'; }
else {
  mic.addEventListener('click', function(){
    var r = new SR();
    r.lang = document.documentElement.lang === 'ar' ? 'ar-SA' : 'en-US';
    r.interimResults = false;
    r.onresult = function(ev){ qEl.value = ev.results[0][0].transcript; state.q = qEl.value; apply(); };
    r.onerror = function(){};
    r.start();
  });
}

/* Photo search: not yet live - honest note */
document.getElementById('scanBtn').addEventListener('click', function(){
  alert('البحث بالصورة سيصل قريبًا إلى سوتاموتشي هب.');
});

/* Accessibility mode */
var a11yBtn = document.getElementById('a11yBtn');
function setA11y(on){
  document.body.classList.toggle('a11y', on);
  a11yBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  try { localStorage.setItem('smt_a11y', on ? '1' : '0'); } catch(e){}
}
a11yBtn.addEventListener('click', function(){
  setA11y(!document.body.classList.contains('a11y'));
});
try { if (localStorage.getItem('smt_a11y') === '1') setA11y(true); } catch(e){}


/* Portfolio render (real work only) */
function pcard(w){
  return '<article class="card">'
    + '<div class="cover" style="background:'+w.grad+';height:150px"><div class="big">'+w.icon+'</div></div>'
    + '<div class="cbody"><div class="cname">'+w.name+'</div>'
    + '<div class="cseller ours">من منتجات سوتا موتشي</div>'
    + '<div style="font-size:13px;color:#5c554d">'+w.what+'</div>'
    + '<a class="cbtn free" href="'+w.href+'" target="_blank" rel="noopener">'+w.linkText+'</a></div></article>';
}
var pg = document.getElementById('portfolioGrid');
if (pg) pg.innerHTML = PORTFOLIO.map(pcard).join('');


/* Per-product own link: hub/#SMT-002 opens only that product (its SMT mark points here) */
function deeplink(){
  var m = location.hash.match(/(SMT|MKT)-\d{3}/);
  if (m) {
    var one = PRODUCTS.filter(function(x){return x.code === m[0];});
    if (one.length) {
      render(one);
      if (one[0].mark) {
        var mb = document.createElement('div');
        mb.style.cssText = 'text-align:center;padding:26px 20px 0';
        mb.innerHTML = '<img src="'+one[0].mark+'" alt="SMT mark '+one[0].code+'" style="width:220px;max-width:70vw;border-radius:14px;box-shadow:0 3px 14px rgba(90,60,30,.18)">'
          + '<div style="font-size:12.5px;color:#8a7f72;margin-top:8px">امسح العلامة أو اضغطها — تفتح هذا المنتج فقط</div>';
        mb.querySelector('img').style.cursor = 'pointer';
        mb.querySelector('img').onclick = function(){ window.scrollTo(0, document.getElementById('oursSection').offsetTop); };
        var sec = document.getElementById('oursSection');
        sec.parentNode.insertBefore(mb, sec);
      }
      if (one[0].ours) {
        document.getElementById('extSection').style.display = 'none';
        var h = document.querySelector('#oursSection h2');
      } else {
        document.getElementById('oursSection').style.display = 'none';
        var h = document.querySelector('#extSection h2');
      }
      if (h) h.textContent = one[0].name;
      window.scrollTo(0, 0);
      return true;
    }
  }
  return false;
}
if (!deeplink()) render(PRODUCTS);
window.addEventListener('hashchange', function(){ if (!deeplink()) render(PRODUCTS); });
if (location.hash === '#order-demo') orderForm(PRODUCTS[1]);
})();
