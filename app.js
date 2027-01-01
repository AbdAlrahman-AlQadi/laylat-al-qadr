"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem("laq2."+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("laq2."+k,JSON.stringify(v))}catch(e){}}};
const APP_VERSION="2.0.5",APP_BUILD="20270101-0901";
/* icons-phosphor.js failing (500/offline) must not kill init: stub phIcon */
if(typeof window.phIcon!=="function")window.phIcon=function(){return ""};
if(typeof window.hydratePhIcons!=="function")window.hydratePhIcons=function(){};
function safe(label,fn){try{return fn()}catch(e){if(window.console)console.warn("[laq]",label,e);return undefined}}
const I18N={ar:{splashSub:"الصلاة والقرآن والأدعية والأذكار",nextPrayer:"الصلاة القادمة",remaining:"المتبقي",prayerTimes:"مواقيت الصلاة",continueReading:"متابعة القراءة",continue:"تابع",dailyWird:"الورد اليومي",events:"المناسبات",searchSurah:"ابحث عن سورة",theme:"المظهر",themeAuto:"حسب الصلاة",themeLight:"فاتح",themeDark:"داكن",language:"اللغة",location:"الموقع",useGps:"استخدم موقعي",city:"المدينة",save:"حفظ",reciter:"القارئ",fontSize:"حجم خط المصحف",bookmarks:"العلامات",home:"الرئيسية",calendar:"التقويم",quran:"القرآن",adhkar:"الأدعية والأذكار",settings:"الإعدادات",listen:"استمع",bookmark:"علامة",share:"مشاركة",tafsir:"التفسير الميسر",close:"إغلاق",ayahs:"آية",noBookmarks:"لا علامات بعد",wirdDone:"أنجزت ورد اليوم",wirdLeft:"متبقي من ورد اليوم",pages:"صفحة",today:"اليوم",showMore:"عرض المزيد",showLess:"عرض أقل",log:"السجل",start:"ابدأ",complete:"أكمل",quickAccess:"الوصول السريع",ayahOfDay:"آية اليوم",qibla:"بوصلة القبلة",tasbih:"عداد التسبيح",khatma:"الختمة",mosques:"البحث عن مساجد",library:"المكتبة الإسلامية",prayerAlerts:"تنبيهات الصلاة",logPrayer:"سجّل صلاة",dhikrUnit:"ذكرًا",page:"صفحة",nextDhikr:"الذكر التالي",reset:"تصفير",currentPage:"الصفحة الحالية",targetDays:"أيام الإنهاء",enableAlerts:"تفعيل التنبيهات",testAlert:"تجربة",settingsHero:"اضبطه كما تحب",settingsHeroSub:"المظهر واللغة والأذان والقرآن والأذكار",themeAuto2:"مواقيت الصلاة",themeAutoNote:"مواقيت الصلاة: فاتح من الشروق إلى المغرب، ثم داكن",simpleMode:"الوضع البسيط",simpleModeSub:"نص كبير وأزرار كبيرة، لكبار السن والأطفال",prayerSection:"الصلاة",changeCity:"تغيير المدينة",detectMove:"اكتشاف تغيّر الموقع",detectMoveSub:"يسألك قبل تحديث مدينتك عندما تبتعد ٣٠ كم أو أكثر",adhanAlerts:"الأذان والتنبيهات",calcMethod:"حساب مواقيت الصلاة",trackPrayers:"تتبّع الصلوات",trackPrayersSub:"سجّل صلواتك وأذكارك من الشاشة الرئيسية",persistentNotif:"إشعار أوقات الصلاة",persistentNotifSub:"إشعار دائم يعرض أوقات الصلوات القادمة",quranAdhkarCal:"القرآن والأذكار والتقويم",mushafSettings:"إعدادات المصحف",mushafSettingsSub:"حجم الخط ولون الصفحة وطريقة القراءة",adhkarSettings:"إعدادات الأذكار",adhkarSettingsSub:"لغة الأذكار ونمط العرض وتخصيص الأذكار",screenDuas:"أدعية على الشاشة",screenDuasSub:"تظهر أثناء استخدام الهاتف",hijriAdjust:"ضبط التاريخ الهجري",hijriAdjustSub:"تصحيح التاريخ الهجري لبلدك",appSection:"التطبيق",widget:"الودجت",widgetSub:"مواقيت الصلاة والأدعية على شاشتك الرئيسية",permissions:"أذونات التطبيق",permissionsSub:"إدارة أذونات الموقع والإشعارات والمنبه",tour:"جولة في التطبيق",tourSub:"جولة في كل أقسام التطبيق",rateApp:"قيّم التطبيق",rateSub:"تقييمك يساعد على انتشار التطبيق، جعله الله في ميزان حسناتك",about:"عن التطبيق",aboutSub:"الأفكار والطلبات والتواصل",licenses:"التراخيص والمصادر",licensesSub:"محتوى وخرائط وبرمجيات من جهات أخرى",fajrAdhan:"أذان فجر منفصل",muezzin:"المؤذن",volume:"مستوى الصوت",preReminder:"تنبيه قبل الصلاة",testAdhan:"تجربة الأذان",testFajr:"تجربة أذان الفجر",stop:"إيقاف",method:"الطريقة",asrMadhab:"مذهب العصر",pageColor:"لون الصفحة",enable:"تفعيل",everyMinutes:"كل (دقائق)",copyNext:"نسخ الصلاة القادمة",forThisTime:"لهذا الوقت",searchAdhkar:"ابحث في الأدعية والأذكار",myAdhkar:"أذكاري",createList:"أنشئ قائمة",reminders:"التذكيرات",on:"مفعّلة",off:"متوقفة",countWord:"العدد",adhkarSourceNote:"النصوص من حصن المسلم للشيخ سعيد بن علي بن وهف القحطاني بأبوابها وتخريجها، والأدعية القرآنية من نص المصحف. دعاء ختم القرآن هنا أدعية قرآنية مختارة لعدم ثبوت دعاء مخصوص بعينه. لم يُولَّد أو يُختصر أي نص.",noFav:"لا مفضلة بعد — اضغط القلب على أي ذكر",searchResults:"نتائج البحث",completed:"أتممت",ofWord:"من",read:"اقرأ",listenTab:"استمع",downloads:"التحميلات",favorites:"المفضلة",allReciters:"كل القرّاء",continueListening:"متابعة الاستماع",juz:"الجزء",searchSurahAyah:"ابحث عن سورة أو آية",searchReciter:"ابحث عن القراء...",downloadText:"تحميل نص المصحف أوفلاين",clearDownloads:"حذف كل التحميلات",quranSourceNote:"نص المصحف من النسخة المحلية الموثقة بالمشروع (تنزيل Tanzil) ولم يُعد كتابته أو توليده. التلاوات من mp3quran.net.",surahsWord:"سورة",downloaded:"محمّلة",notDownloaded:"لا تحميلات صوتية بعد",dailyGoal:"حدّد وردًا يوميًا",hijriMode:"هجري",gregMode:"ميلادي",upcomingEvents:"المناسبات القادمة",daysWord:"يومًا",todayWord:"اليوم",adhanLimits:"بصراحة: هذا تطبيق ويب (PWA). الأذان الكامل يعمل تلقائيًا ما دام التطبيق مفتوحًا أو مثبّتًا ويعمل في الخلفية، ويصلك إشعار عند كل صلاة تضغطه فيُشغَّل الأذان. المتصفحات لا تسمح لمنبه دقيق يعمل والتطبيق مغلق تمامًا أو الهاتف مقفل مثل التطبيقات الأصلية (أندرويد/iOS)؛ لذلك لا يمكن ضمان الأذان التلقائي عند الإغلاق الكامل إلا بنسخة أصلية.",offlineCalcNote:"عند انقطاع الإنترنت تُحسب المواقيت محليًا من موقعك بالطريقة المختارة (الهيئة المصرية افتراضيًا).",screenDuaNote:"في نسخة الويب تظهر الأدعية أثناء فتح التطبيق فقط؛ الظهور فوق التطبيقات الأخرى يحتاج نسخة أصلية.",widgetNote:"ودجت الشاشة الرئيسية غير متاح لتطبيقات الويب؛ ثبّت التطبيق على الشاشة الرئيسية من متصفحك، واستخدم إشعار أوقات الصلاة الدائم بديلًا."},
en:{splashSub:"Prayer, Quran, Duas & Adhkar",nextPrayer:"Next prayer",remaining:"Remaining",prayerTimes:"Prayer times",continueReading:"Continue reading",continue:"Continue",dailyWird:"Daily wird",events:"Events",searchSurah:"Search surah",theme:"Theme",themeAuto:"By prayer",themeLight:"Light",themeDark:"Dark",language:"Language",location:"Location",useGps:"Use my location",city:"City",save:"Save",reciter:"Reciter",fontSize:"Mushaf font size",bookmarks:"Bookmarks",home:"Home",calendar:"Calendar",quran:"Quran",adhkar:"Duas & Adhkar",settings:"Settings",listen:"Listen",bookmark:"Bookmark",share:"Share",tafsir:"Tafsir al-Muyassar",close:"Close",ayahs:"ayahs",noBookmarks:"No bookmarks yet",wirdDone:"Today's wird done",wirdLeft:"left of today's wird",pages:"pages",today:"Today",showMore:"Show more",showLess:"Show less",log:"Log",start:"Start",complete:"Continue",quickAccess:"Quick access",ayahOfDay:"Ayah of the day",qibla:"Qibla compass",tasbih:"Tasbih counter",khatma:"Khatma",mosques:"Find mosques",library:"Islamic library",prayerAlerts:"Prayer alerts",logPrayer:"Log prayer",dhikrUnit:"adhkar",page:"Page",nextDhikr:"Next dhikr",reset:"Reset",currentPage:"Current page",targetDays:"Days to finish",enableAlerts:"Enable alerts",testAlert:"Test",settingsHero:"Make it yours",settingsHeroSub:"Theme, language, adhan, Quran and adhkar",themeAuto2:"Prayer times",themeAutoNote:"Prayer times: light from sunrise to maghrib, then dark",simpleMode:"Simple mode",simpleModeSub:"Big text and buttons, for elders and children",prayerSection:"Prayer",changeCity:"Change city",detectMove:"Detect location change",detectMoveSub:"Asks before updating your city when you move 30 km or more",adhanAlerts:"Adhan & alerts",calcMethod:"Prayer time calculation",trackPrayers:"Prayer tracking",trackPrayersSub:"Log prayers and adhkar from home",persistentNotif:"Prayer times notification",persistentNotifSub:"Persistent notification with upcoming prayers",quranAdhkarCal:"Quran, adhkar & calendar",mushafSettings:"Mushaf settings",mushafSettingsSub:"Font size, page color, reading mode",adhkarSettings:"Adhkar settings",adhkarSettingsSub:"Language, display, customization",screenDuas:"Duas on screen",screenDuasSub:"Appear while using the phone",hijriAdjust:"Hijri date adjustment",hijriAdjustSub:"Correct the Hijri date for your country",appSection:"App",widget:"Widget",widgetSub:"Prayer times and duas on your home screen",permissions:"App permissions",permissionsSub:"Location, notifications, alarm",tour:"App tour",tourSub:"Tour all sections",rateApp:"Rate the app",rateSub:"Your rating helps the app spread",about:"About",aboutSub:"Ideas, requests, contact",licenses:"Licenses & sources",licensesSub:"Third-party content, maps, software",fajrAdhan:"Separate Fajr adhan",muezzin:"Muezzin",volume:"Volume",preReminder:"Pre-prayer reminder",testAdhan:"Test adhan",testFajr:"Test Fajr adhan",stop:"Stop",method:"Method",asrMadhab:"Asr madhab",pageColor:"Page color",enable:"Enable",everyMinutes:"Every (minutes)",copyNext:"Copy next prayer",forThisTime:"For this time",searchAdhkar:"Search duas & adhkar",myAdhkar:"My adhkar",createList:"Create a list",reminders:"Reminders",on:"On",off:"Off",countWord:"Count",adhkarSourceNote:"Texts from Hisn al-Muslim with chapter citations; Quranic duas from the mushaf text. Nothing was generated or paraphrased.",noFav:"No favorites yet — tap the heart on any dhikr",searchResults:"Search results",completed:"Completed",ofWord:"of",read:"Read",listenTab:"Listen",downloads:"Downloads",favorites:"Favorites",allReciters:"All reciters",continueListening:"Continue listening",juz:"Juz",searchSurahAyah:"Search surah or ayah",searchReciter:"Search reciters...",downloadText:"Download mushaf text offline",clearDownloads:"Delete all downloads",quranSourceNote:"Mushaf text from the project verified local copy (Tanzil); never retyped or generated. Recitations from mp3quran.net.",surahsWord:"surahs",downloaded:"downloaded",notDownloaded:"No audio downloads yet",dailyGoal:"Set a daily wird",hijriMode:"Hijri",gregMode:"Gregorian",upcomingEvents:"Upcoming events",daysWord:"days",todayWord:"Today",adhanLimits:"Honestly: this is a web app (PWA). The full adhan plays automatically while the app is open or installed running in background, and a notification arrives at each prayer; tap it to play the adhan. Browsers do not allow exact alarms when fully closed/locked like native Android/iOS apps, so automatic adhan when fully closed needs a native version.",offlineCalcNote:"Offline, times are calculated locally from your location with the chosen method (Egyptian Authority by default).",screenDuaNote:"In the web version duas appear only while the app is open; overlaying other apps needs a native version.",widgetNote:"Home-screen widgets are unavailable to web apps; install the app to your home screen and use the persistent prayer notification instead."}};
let lang=store.get("lang","ar"),theme=store.get("theme","auto");
const t=k=>I18N[lang][k]||k;
const digits=s=>lang==="ar"?String(s).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]):String(s);
const RECITERS=[["minshawi","محمد صديق المنشاوي","muhammad-minshawi/r1/"],["dosari","ياسر الدوسري","yasser-dosari/r1/"],["alafasy","مشاري راشد العفاسي","mishary-alafasy/r1/"],["sudais","عبدالرحمن السديس","abdulrahman-sudais/r1/"],["muaiqly","ماهر المعيقلي","maher-muaiqly/r1/"],["ghamdi","سعد الغامدي","saad-ghamdi/r1/"],["shatri","أبو بكر الشاطري","abubakr-shatri/r1/"],["husary","محمود خليل الحصري","mahmoud-husary/r1/"],["ajmi","أحمد بن علي العجمي","ahmad-ajmi/r1/"],["juhani","عبدالله عواد الجهني","abdullah-juhani/r1/"],["shuraim","سعود الشريم","saud-shuraim/r1/"],["basit","عبدالباسط عبدالصمد","abdulbasit-abdulsamad/r3/"],["jalil","خالد الجليل","khalid-jalil/r1/"],["ayyub","محمد أيوب","muhammad-ayyub/r1/"],["hudhaifi","علي بن عبدالرحمن الحذيفي","ali-hudhaifi/r1/"],["rifai","هاني الرفاعي","hani-rifai/r1/"],["banna","محمود علي البنا","mahmoud-banna/r1/"],["abkar","إدريس أبكر","idrees-abkar/r1/"],["jaber","علي جابر","ali-jaber/r1/"],
["minshawi-mj","محمد صديق المنشاوي (مجود)","muhammad-minshawi/r2/"],["husary-mj","محمود خليل الحصري (مجود)","mahmoud-husary/r2/"],["basit-mj","عبدالباسط عبدالصمد (مجود)","abdulbasit-abdulsamad/r1/"],["banna-mj","محمود علي البنا (مجود)","mahmoud-banna/r2/"],["muaiqly-mj","ماهر المعيقلي (مجود)","maher-muaiqly/r3/"]];
const PRAYERS=[["Fajr","الفجر"],["Sunrise","الشروق"],["Dhuhr","الظهر"],["Asr","العصر"],["Maghrib","المغرب"],["Isha","العشاء"]];
let timings=null,hijri=null,loc=store.get("loc",{city:"Cairo",country:"Egypt",label:"القاهرة"});
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 $$("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));$$("[data-i18n-ph]").forEach(e=>e.placeholder=t(e.dataset.i18nPh));
 $("#appTitle").textContent=lang==="ar"?"ليلة القدر":"Laylat al-Qadr";document.title=$("#appTitle").textContent;
 $$("#langSeg button").forEach(b=>b.classList.toggle("active",b.dataset.v===lang));
 [["surahs",()=>renderSurahs($("#qSearch").value)],["adhkar",renderAdhkar],["bookmarks",renderBookmarks],
  ["prayers",renderPrayers],["continue",renderContinue],["quick",renderQuick],["adhkarHome",renderAdhkarHome],
  ["ayahDay",renderAyahDay],["settings",()=>{if(typeof renderSettings==="function")renderSettings()}],
  ["track",applyTrack],["trackerTitle",()=>{$("#trackerTitle").textContent=t("today")}],
  ["headerDate",()=>{$("#headerDate").textContent=hijriText()}]
 ].forEach(([label,fn])=>safe("applyLang:"+label,fn));}
function applyTheme(){$$("#themeSeg button").forEach(b=>b.classList.toggle("active",b.dataset.v===theme));
 let light=theme==="light";
 if(theme==="auto"&&timings){const now=new Date(),mins=now.getHours()*60+now.getMinutes();
  const p=s=>{const[a,b]=s.split(":").map(Number);return a*60+b};
  light=mins>=p(timings.Sunrise)&&mins<p(timings.Maghrib);}
 document.body.classList.toggle("light",light);}
async function fetchTimings(){const today=new Date().toDateString(),cache=store.get("timings",null);
 if(cache&&cache.day===today&&cache.loc===JSON.stringify(loc)){timings=cache.timings;hijri=cache.hijri;afterTimings();return}
 let url;
 if(loc.lat)url=`https://api.aladhan.com/v1/timings/${Math.floor(Date.now()/1000)}?latitude=${loc.lat}&longitude=${loc.lon}&method=${typeof SET!=="undefined"?SET.method:5}&school=${typeof SET!=="undefined"?SET.madhab:0}`;
 else url=`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(loc.city)}&country=${encodeURIComponent(loc.country)}&method=${typeof SET!=="undefined"?SET.method:5}&school=${typeof SET!=="undefined"?SET.madhab:0}`;
 try{const ctl=new AbortController();setTimeout(()=>ctl.abort(),6000);const r=await fetch(url,{signal:ctl.signal}),j=await r.json();timings=j.data.timings;hijri=j.data.date.hijri;
  /* QA 2027-01-01: remember the resolved city coords/timezone so the offline
     fallback computes for THIS city, not always Cairo. */
  if(j.data.meta&&j.data.meta.latitude){loc.lat=j.data.meta.latitude;loc.lon=j.data.meta.longitude;
   loc.tz=j.data.meta.timezone||loc.tz;store.set("loc",loc)}
  store.set("timings",{day:today,loc:JSON.stringify(loc),timings,hijri});}catch(e){const c=loc.lat?loc:{lat:30.0444,lon:31.2357};
   timings=calcTimingsOffline(c.lat,c.lon,new Date(),typeof SET!=="undefined"?SET.method:5,typeof SET!=="undefined"?SET.madhab:0,loc.tz?tzOffsetHours(loc.tz):(loc.lat?null:tzOffsetHours("Africa/Cairo")));
   hijri=cache?cache.hijri:null}
 afterTimings();}
function hijriText(){const adj=typeof SET!=="undefined"?SET.hijriAdjust:0;
 const d=new Date();d.setDate(d.getDate()+adj);
 try{return digits(new Intl.DateTimeFormat(lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(d))}catch(e){return""}}
function locLabel(){const l=loc.label||loc.city||"";
 if(l==="موقعي الحالي"||l==="My location")return lang==="ar"?"موقعي الحالي":"My location";
 if(lang==="ar"&&!/[؀-ۿ]/.test(l))return loc.city==="Cairo"?"القاهرة":l;
 if(lang!=="ar"&&/[؀-ۿ]/.test(l))return loc.city||l;return l}
function applyOffsets(){if(!timings||timings.__off)return;timings.__off=1;
  PRAYERS.forEach(([k])=>{const o=(typeof SET!=="undefined"&&SET.offsets&&SET.offsets[k])||0;
   if(o&&timings[k]){let[h,m]=timings[k].split(":").map(Number);let t=h*60+m+o;
    timings[k]=String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}})}
function afterTimings(){applyOffsets();$("#headerDate").textContent=hijriText();
 $("#locLine").textContent=locLabel();renderAdhkarHome();scheduleAlerts();$("#setLoc").textContent=locLabel();renderPrayers();applyTheme();renderCalendar();if(typeof renderAdhkar==="function")renderAdhkar();}
function fmtTime(s){let[h,m]=s.split(":").map(Number);const ap=h>=12?(lang==="ar"?"م":"PM"):(lang==="ar"?"ص":"AM");h=h%12||12;return digits(h+":"+String(m).padStart(2,"0"))+" "+ap}
function prayerMins(k){const[a,b]=timings[k].split(":").map(Number);return a*60+b}
function nextPrayerInfo(){const now=new Date(),mins=now.getHours()*60+now.getMinutes();
 for(const[k,ar]of PRAYERS){if(k!=="Sunrise"&&prayerMins(k)>mins)return{k,ar,pm:prayerMins(k)}}
 return{k:"Fajr",ar:"الفجر",pm:prayerMins("Fajr")+1440}}
function dayKey(d=new Date()){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function trackerData(){return store.get("tracker",{})}
function renderPrayers(){if(!timings)return;const done=(trackerData()[dayKey()]||{});
 $("#trackerGrid").innerHTML=PRAYERS.map(([k,ar])=>`<div><div class="tp-name">${lang==="ar"?ar:k}</div>
  <div class="tp-time"><bdi>${fmtTime(timings[k]).replace(/\s[صم]$/,"").replace(/\s[AP]M$/,"")}</bdi></div>
  ${k==="Sunrise"?`<span class="check-circle sun">${phIcon("sun")}</span>`
   :`<button class="check-circle${done[k]?" done":""}" data-k="${k}" aria-label="${ar}">${phIcon("check")}</button>`}</div>`).join("");
 $$("#trackerGrid .check-circle[data-k]").forEach(b=>b.onclick=()=>togglePrayer(b.dataset.k));
 const next=nextPrayerInfo();
 $("#nextName").textContent=lang==="ar"?next.ar:next.k;$("#nextTime").textContent=fmtTime(timings[next.k]);
 const lastDue=[...PRAYERS].reverse().find(([k])=>k!=="Sunrise"&&prayerMins(k)<=new Date().getHours()*60+new Date().getMinutes());
 const logK=lastDue?lastDue[0]:"Isha",logAr=(PRAYERS.find(p=>p[0]===logK)||[])[1];
 $("#logPrayerLabel").textContent=t("logPrayer")+" "+(lang==="ar"?logAr:logK);
 $("#logPrayerBtn").onclick=()=>togglePrayer(logK,true);
 clearInterval(window.__cd);const tick=()=>{let diff=next.pm*60-(new Date().getHours()*3600+new Date().getMinutes()*60+new Date().getSeconds());
  if(diff<0)diff+=86400;const h=Math.floor(diff/3600),m=Math.floor(diff%3600/60),sec=diff%60;
  $("#countdown").textContent=digits([h,m,sec].map(x=>String(x).padStart(2,"0")).join(":"))};tick();window.__cd=setInterval(tick,1000);}
function togglePrayer(k,force){const all=trackerData(),dk=dayKey();all[dk]=all[dk]||{};
 all[dk][k]=force?true:!all[dk][k];if(!all[dk][k])delete all[dk][k];store.set("tracker",all);renderPrayers();renderHistory();}
function renderHistory(){const all=trackerData(),rows=[];
 for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);const rec=all[dayKey(d)]||{};
  const n=PRAYERS.filter(([k])=>k!=="Sunrise"&&rec[k]).length;
  rows.push(`<li><span>${digits(d.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{weekday:"long",day:"numeric",month:"numeric"}))}</span><bdi>${digits(n)} / ${digits(5)}</bdi></li>`)}
 $("#trackerHistory").innerHTML=rows.join("");}
/* calendar */
let calOffset=0,calMode="hijri",calSelected=new Date();
const EVENTS={"1-1":"رأس السنة الهجرية","1-10":"يوم عاشوراء","3-12":"المولد النبوي","7-27":"الإسراء والمعراج","8-15":"ليلة النصف من شعبان","9-1":"بداية رمضان","9-17":"نزول القرآن","9-21":"ليلة وترية — تحرّي ليلة القدر","9-23":"ليلة وترية — تحرّي ليلة القدر","9-25":"ليلة وترية — تحرّي ليلة القدر","9-27":"ليلة القدر","9-29":"ليلة وترية — تحرّي ليلة القدر","10-1":"عيد الفطر","12-9":"يوم عرفة","12-10":"عيد الأضحى"};
const UPCOMING=[[7,27,"الإسراء والمعراج"],[8,15,"ليلة النصف من شعبان"],[9,1,"بداية رمضان"],[9,17,"نزول القرآن"],[9,27,"ليلة القدر"]];
function hijriParts(d){const adj=typeof SET!=="undefined"?SET.hijriAdjust:0;
 const dd=new Date(d);dd.setDate(dd.getDate()+adj);
 const f=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"});
 const p={};f.formatToParts(dd).forEach(x=>p[x.type]=+x.value);return p}
function hijriLong(d){const adj=typeof SET!=="undefined"?SET.hijriAdjust:0;const dd=new Date(d);dd.setDate(dd.getDate()+adj);
 return digits(new Intl.DateTimeFormat(lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(dd))}
function gregLong(d){return digits(d.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}
function eventOf(d){const p=hijriParts(d);return EVENTS[p.month+"-"+p.day]||null}
function renderCalendar(){const today=new Date();
 $("#calTodayHijri").textContent=hijriLong(today);
 $("#calTodayGreg").textContent=gregLong(today);
 $$("#calModeSeg button").forEach(b=>b.classList.toggle("active",b.dataset.v===calMode));
 const dows=lang==="ar"?["ن","ث","ر","خ","ج","س","ح"]:["M","T","W","T","F","S","S"];
 let days=[];
 if(calMode==="hijri"){const hp=hijriParts(today);let target={y:hp.year,m:hp.month+calOffset};
  while(target.m>12){target.m-=12;target.y++}while(target.m<1){target.m+=12;target.y--}
  for(let i=-70;i<120;i++){const d=new Date();d.setDate(d.getDate()+i);const p=hijriParts(d);
   if(p.year===target.y&&p.month===target.m)days.push(d)}
  days.sort((a,b)=>hijriParts(a).day-hijriParts(b).day);
  $("#calTitle").textContent=digits(new Intl.DateTimeFormat(lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{month:"long",year:"numeric"}).format(days[0]||today));
 }else{const base=new Date(today.getFullYear(),today.getMonth()+calOffset,1);
  const n=new Date(base.getFullYear(),base.getMonth()+1,0).getDate();
  for(let i=1;i<=n;i++)days.push(new Date(base.getFullYear(),base.getMonth(),i));
  $("#calTitle").textContent=digits(base.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{month:"long",year:"numeric"}));}
 let html=dows.map(d=>`<span class="dow">${d}</span>`).join("");
 if(days[0]){const first=(days[0].getDay()+6)%7;html+="<span></span>".repeat(first)}
 const todayStr=today.toDateString(),selStr=calSelected.toDateString();
 html+=days.map(d=>{const p=hijriParts(d),ev=eventOf(d);
  const main=calMode==="hijri"?p.day:d.getDate();
  const sub=calMode==="hijri"?d.getDate():p.day;
  const subMonth=(calMode==="greg"&&p.day===1)?" "+new Intl.DateTimeFormat(lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{month:"short"}).format(d):"";
  return`<button class="day${d.toDateString()===todayStr?" today":""}${d.toDateString()===selStr?" selected":""}${ev?" event":""}" data-date="${d.toISOString()}">
   ${ev?'<i class="ev-dot"></i>':""}${digits(main)}<small>${digits(sub)}${subMonth}</small></button>`}).join("");
 $("#calGrid").innerHTML=html;
 $$("#calGrid .day").forEach(b=>b.onclick=()=>{calSelected=new Date(b.dataset.date);renderCalendar()});
 const ev=eventOf(calSelected);
 $("#calSummary").innerHTML=`<b>${calMode==="hijri"?hijriLong(calSelected):gregLong(calSelected)}</b>
  <span>${calMode==="hijri"?gregLong(calSelected):hijriLong(calSelected)}${ev?" · "+ev:""}</span>`;
 renderUpcoming();}
function nextEventDate(m,day){const today=new Date();today.setHours(0,0,0,0);
 for(let i=0;i<400;i++){const d=new Date(today);d.setDate(d.getDate()+i);const p=hijriParts(d);
  if(p.month===m&&p.day===day)return{date:d,inDays:i}}return null}
function renderUpcoming(){const rows=UPCOMING.map(([m,day,name])=>{const r=nextEventDate(m,day);return{name,...r}})
 .filter(r=>r.date).sort((a,b)=>a.inDays-b.inDays);
 $("#upcomingList").innerHTML=rows.map(r=>`<button class="set-row" data-date="${r.date.toISOString()}">
  <span class="days-badge"><b>${digits(r.inDays)}</b><small>${r.inDays===0?t("todayWord"):lang==="ar"&&r.inDays>=3&&r.inDays<=10?"أيام":t("daysWord")}</small></span>
  <span class="set-text"><h4>${r.name}</h4><p>${hijriLong(r.date)}، ${gregLong(r.date)}</p></span>
  ${phIcon("caret-left","duotone","chev")}</button>`).join("");
 $$("#upcomingList .set-row").forEach(b=>b.onclick=()=>{calSelected=new Date(b.dataset.date);
  calOffset=0;renderCalendar();window.scrollTo({top:0,behavior:"smooth"})});}
$$("#calModeSeg button").forEach(b=>b.onclick=()=>{calMode=b.dataset.v;calOffset=0;renderCalendar()});
$("#calSettings").onclick=()=>showTab("settings");
$("#calTitleBtn").onclick=()=>{const picker=$("#calPicker");picker.hidden=!picker.hidden;if(picker.hidden)return;
 const months=calMode==="hijri"
  ?Array.from({length:12},(_,i)=>new Intl.DateTimeFormat(lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{month:"long"}).format(new Date(2027,i,15)))
  :Array.from({length:12},(_,i)=>new Date(2027,i,1).toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{month:"long"}));
 picker.innerHTML=months.map((m,i)=>`<button data-m="${i}">${m}</button>`).join("");
 $$("#calPicker button").forEach(b=>b.onclick=()=>{const target=+b.dataset.m;
  if(calMode==="hijri"){const cur=hijriParts(new Date()).month-1;calOffset=target-cur}
  else calOffset=target-new Date().getMonth();
  picker.hidden=true;renderCalendar()})};
/* quran */
const SURAHS=window.__LAQ_SURAHS__||[];let curSurah=null,curAyah=null;
const norm=s=>s.replace(/ٰ/g,"ا").replace(/[ً-ٟـ]/g,"").replace(/[إأآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").trim();
/* Ayah search matching: the mushaf writes الرَّحْمَٰن / ٱلصَّلَوٰة with dagger alef U+0670
   (and وٰ in الصلوة). One normalization cannot serve both spellings, so match a
   query against several normalized forms of the verse:
   dagger->ا (الرحمان/الصلواة), dagger deleted (الرحمن), and وٰ->ا (الصلاة). */
function normForms(s){const base=x=>x.replace(/[ً-ٟـ]/g,"").replace(/[إأآٱ]/g,"ا")
   .replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").trim();
  return[base(s.replace(/ٰ/g,"ا")),base(s.replace(/ٰ/g,"")),
         base(s.replace(/وٰ/g,"ا").replace(/ٰ/g,""))]}
function ayahMatches(verse,query){const qs=normForms(query).filter(q=>q.length>=2);
  if(!qs.length)return false;const vs=normForms(verse);
  return qs.some(q=>vs.some(v=>v.includes(q)))}
/* Basmala: data/text first ayahs embed it (except 9). Compare the first four
   words normalized, so diacritic order (shadda+fatha vs fatha+shadda) is moot. */
const BASMALA_FORMS=normForms("بسم الله الرحمن الرحيم");
function stripBasmala(txt){const words=String(txt).trim().split(/\s+/);
  if(words.length>4&&normForms(words.slice(0,4).join(" "))
     .some(f=>BASMALA_FORMS.includes(f)))
   return words.slice(4).join(" ");
  return txt}
function readerAyahText(n,a,txt){return(a===1&&n!==1&&n!==9)?stripBasmala(txt):txt}
function surahName(s){const x=typeof s==="number"?SURAHS[s-1]:s;
  return x?(lang==="en"?x.en:x.name):""}
const JUZ_PAGES=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
function juzOfPage(p){let j=1;JUZ_PAGES.forEach((sp,i)=>{if(p>=sp)j=i+1});return j}
function renderSurahs(q=""){const nq=norm(q);
 let _lastJuz=0;
 $("#surahList").innerHTML=SURAHS.filter(s=>!nq||norm(s.name).includes(nq)||s.en.toLowerCase().includes(q.toLowerCase())||String(s.n)===q.trim())
 .map(s=>{const j=juzOfPage(START_PAGES[s.n-1]);const head=(typeof SET!=="undefined"&&SET.juzTitles&&j!==_lastJuz)?`<h3 class="section-title juz-head">الجزء ${digits(j)}</h3>`:"";_lastJuz=j;return head+`<button class="set-row" data-n="${s.n}"><span class="num">${digits(s.n)}</span>
  <span class="set-text"><h4>${surahName(s)}</h4><p>${lang==="ar"?s.type+"، "+digits(s.ayahs)+" "+t("ayahs")+"، "+t("page")+" "+digits(START_PAGES[s.n-1]):s.tr+" · "+s.ayahs+" "+t("ayahs")+" · "+t("page")+" "+START_PAGES[s.n-1]}</p></span>
  ${phIcon("caret-left","duotone","chev")}</button>`}).join("");
 $$("#surahList .set-row").forEach(b=>b.onclick=()=>openSurah(+b.dataset.n));
 renderQuranHero();}
function renderQuranHero(){const last=store.get("last",null);
 const n=last?last.n:1,a=last?last.ayah:1,page=ayahPage(n,a);
 $("#lastReadSurah").textContent=surahName(n);
 $("#lastReadMeta").textContent=t("page")+" "+digits(page)+"، "+t("juz")+" "+digits(juzOfPage(page));
 $("#lastReadBtn").onclick=()=>openSurah(n,a);
 const perDay=Math.ceil((604-khatma.page)/Math.max(khatma.days,1));
 $("#khatmaCardSub").textContent=khatma.page?t("page")+" "+digits(khatma.page)+" · "+digits(perDay)+" "+t("page")+"/"+(lang==="ar"?"يوم":"day"):t("dailyGoal");
 renderListenCard();}
function loadScript(src){return new Promise((res,rej)=>{const sc=document.createElement("script");sc.src=src;sc.onload=res;sc.onerror=rej;document.head.appendChild(sc)})}
async function openSurah(n,ayah){curSurah=n;$("#readerTitle").textContent=surahName(n);
 if(!window.__LAQ_TX||!window.__LAQ_TX[n])await loadScript(`data/text/${n}.js`);
 const verses=window.__LAQ_TX[n];
 /* 1: basmala IS ayah 1, shown once in the text, no gold header.
    9: no basmala at all. Others: gold header + embedded copy stripped. */
 $("#bismillah").textContent=(n===1||n===9)?"":"بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
 $("#bismillah").hidden=(n===1||n===9);
 $("#ayahs").innerHTML=verses.map((v,i)=>{const txt=readerAyahText(n,i+1,v);
  return`<span class="a" data-a="${i+1}">${txt} <span class="an">﴿${digits(i+1)}﴾</span></span>`}).join(" ");
 $$("#ayahs .a").forEach(e=>e.onclick=()=>openSheet(n,+e.dataset.a,verses[+e.dataset.a-1]));
 store.set("last",{n,ayah:ayah||1});showTab("reader");renderContinue();if(typeof applyMushaf==="function")applyMushaf();
 if(ayah){const el=$(`#ayahs .a[data-a="${ayah}"]`);if(el)el.scrollIntoView({block:"center"})}}
function reciter(){return RECITERS.find(r=>r[0]===store.get("reciter","minshawi"))||RECITERS[0]}
let listenState=store.get("listen",null);
function audioUrl(n,rec){const r=RECITERS.find(x=>x[0]===rec)||reciter();
 return `https://cdn.mp3quran.net/audio/${r[2]}${String(n).padStart(3,"0")}.mp3`}
async function playSurah(n,recId){const p=$("#player");const rec=recId||store.get("reciter","minshawi");
 listenState={n,reciter:rec,time:0,duration:0};store.set("listen",listenState);
 const url=audioUrl(n,rec);let src=url;
 try{const cache=await caches.open("laq-audio");const hit=await cache.match(url);
  if(hit)src=URL.createObjectURL(await hit.blob())}catch(e){}
 p.src=src;p.play();renderListenCard()}
function fmtDur(sec){if(!sec||!isFinite(sec))return"٠:٠٠";const m=Math.floor(sec/60),x=Math.floor(sec%60);
 return digits(m+":"+String(x).padStart(2,"0"))}
function renderListenCard(){if(!listenState){
  $("#listenSurah").textContent=lang==="ar"?"استمع لسورة":"Listen";
  $("#listenReciter").textContent=reciter()[1];$("#listenTime").textContent="";
  $("#miniRing").style.strokeDashoffset=226;
  $("#miniPlayIcon").innerHTML=phIcon("play");return}
 const r=RECITERS.find(x=>x[0]===listenState.reciter)||RECITERS[0];
 $("#listenSurah").textContent=surahName(listenState.n);
 $("#listenReciter").textContent=r[1];
 $("#listenTime").textContent=fmtDur(listenState.time)+" / "+fmtDur(listenState.duration);
 const pct=listenState.duration?listenState.time/listenState.duration:0;
 $("#miniRing").style.strokeDashoffset=226*(1-pct);
 const p=$("#player");$("#miniPlayIcon").innerHTML=phIcon(!p.paused&&p.src?"pause":"play");}

const TAFSIRS=[["muyassar","الميسر",0],["saadi","السعدي",91],["ibnkathir","ابن كثير",14],["tabari","الطبري",15],["qurtubi","القرطبي",90],["baghawi","البغوي",94],["wasit","الوسيط",93]];
async function loadTafsir(n,a){const key=store.get("tafsir","muyassar");
 $$("#tafsirChips button").forEach(b=>b.classList.toggle("active",b.dataset.tf===key));
 $("#sheetTafsir").textContent="…";
 const t=TAFSIRS.find(x=>x[0]===key)||TAFSIRS[0];
 try{if(!t[2]){if(!window.__LAQ_TFM||!window.__LAQ_TFM[n])await loadScript(`data/tafsir/muyassar/${n}.js`);
   $("#sheetTafsir").textContent=window.__LAQ_TFM[n][a-1]||"—";return}
  const ck="tfc."+key+"."+n+"."+a,cached=store.get(ck,null);
  if(cached){$("#sheetTafsir").textContent=cached;return}
  const r=await fetch("https://api.qurancdn.com/api/qdc/tafsirs/"+t[2]+"/by_ayah/"+n+":"+a);
  const j=await r.json();let tx=((j&&j.tafsir&&j.tafsir.text)||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
  if(tx)store.set(ck,tx);$("#sheetTafsir").textContent=tx||"—";
 }catch(e){$("#sheetTafsir").textContent="—"}}
async function openSheet(n,a,txt){curAyah=a;$("#sheetTitle").textContent=surahName(n)+" · "+digits(a);
 $("#sheetAyah").textContent=readerAyahText(n,a,txt);$("#sheet").hidden=false;
 $("#tafsirChips").innerHTML=TAFSIRS.map(t=>`<button class="chip" data-tf="${t[0]}">${t[1]}</button>`).join("");
 $$("#tafsirChips button").forEach(b=>b.onclick=()=>{store.set("tafsir",b.dataset.tf);loadTafsir(n,a)});
 loadTafsir(n,a)}
const START_PAGES=[1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,586,587,587,589,590,591,592,593,594,594,595,595,596,596,597,597,598,598,599,599,600,600,601,601,601,602,602,602,603,603,603,604,604,604];
function ayahPage(n,a){const start=START_PAGES[n-1],end=n<114?START_PAGES[n]:604,total=SURAHS[n-1].ayahs;
 return Math.min(604,Math.max(start,Math.round(start+(end-start)*(a-1)/Math.max(total,1))))}
function renderContinue(){const last=store.get("last",null);
 $("#continueSurah").textContent=last?surahName(last.n):(lang==="ar"?"الفاتحة":"Al-Faatiha");
 $("#continueText").textContent=last?t("page")+" "+digits(ayahPage(last.n,last.ayah))+" · "+digits(last.ayah):t("page")+" "+digits(1);
 $("#continueBtn").onclick=()=>last?openSurah(last.n,last.ayah):openSurah(1,1);}
function renderBookmarks(){const bm=store.get("bookmarks",[]);
 $("#bookmarkList").innerHTML=bm.length?bm.map((b,i)=>`<li data-i="${i}"><span>${surahName(b.n)} · ${digits(b.a)}</span><button class="bm-del" data-del="${i}" aria-label="حذف العلامة">✕</button></li>`).join(""):`<li class="muted">${t("noBookmarks")}</li>`;
 $$("#bookmarkList li[data-i]").forEach(li=>li.onclick=e=>{if(e.target.dataset.del!==undefined){bm.splice(+e.target.dataset.del,1);store.set("bookmarks",bm);renderBookmarks();return}const b=bm[+li.dataset.i];openSurah(b.n,b.a)});}
/* adhkar */
let adhkarCat="morning";let counts=store.get("adhkarCounts."+dayKey(),{});
function adhkarCats(){return (window.__LAQ_ADHKAR__||[]).filter(c=>typeof SET==="undefined"||!SET.hiddenAdhkar.includes(c.id))}
function favorites(){return store.get("favAdhkar",[])}
function openAdhkarCat(id){adhkarCat=id;$("#adhkarHome").hidden=true;$("#adhkarDetail").hidden=false;renderAdhkarDetail();window.scrollTo(0,0)}
const ADHKAR_PH={morning:"sun-horizon",evening:"cloud-moon",sleep:"moon",wake:"sun","after-prayer":"mosque",khatma:"book-open-text","adhan-wudu":"megaphone",prayer:"hands-praying",home:"house",food:"fork-knife",istighfar:"drop",salawat:"sparkle",karb:"heart",illness:"first-aid-kit","quran-duas":"book-open",nabawi:"hand-heart",istikhara:"arrows-split",travel:"airplane-tilt",rizq:"plant",rain:"cloud-rain",family:"users-three",night:"star",clothing:"coat-hanger",ramadan:"moon-stars",hajj:"flag",dead:"flower"};
function renderAdhkar(){const cats=adhkarCats();
 const cur=adhkarPeriod(),sug=cats.find(c=>c.id===cur)||cats[0];
 if(sug){$("#suggestedTitle").textContent=lang==="ar"?sug.ar:sug.en;
  $("#suggestedCount").textContent=digits(sug.items.length)+" "+t("dhikrUnit");
  $("#suggestedStart").onclick=()=>openAdhkarCat(sug.id)}
 const fav=favorites();
 $("#myAdhkarSub").textContent=fav.length?digits(fav.length)+" "+t("dhikrUnit"):t("createList");
 $("#tasbihCardSub").textContent=t("countWord")+" "+digits(tasbih.total);
 const rem=store.get("adhkarReminders",false);
 $("#remindersState").textContent=rem?t("on"):t("off");
 $("#remindersToggle").classList.toggle("on",rem);
 const q=norm($("#adhkarSearch").value||"");
 const list=q?cats.filter(c=>norm(c.ar).includes(q)||c.items.some(it=>norm(it.t).includes(q))):cats;
 $("#adhkarCatList").innerHTML=list.map(c=>`<button class="set-row" data-cat="${c.id}">
  <span class="set-icon${c.id==="ramadan"?" gold":""}">${phIcon(ADHKAR_PH[c.id]||"heart")}</span>
  <span class="set-text"><h4>${lang==="ar"?c.ar:c.en}</h4><p>${digits(c.items.length)} ${t("dhikrUnit")}</p></span>
  ${phIcon("caret-left","duotone","chev")}</button>`).join("");
 $$("#adhkarCatList .set-row").forEach(b=>b.onclick=()=>openAdhkarCat(b.dataset.cat));
 if(!$("#adhkarDetail").hidden)renderAdhkarDetail();}
function renderAdhkarDetail(){const favMode=adhkarCat==="__fav";
 const cat=favMode?{id:"__fav",ar:t("myAdhkar"),en:t("myAdhkar"),items:favorites()}
  :(window.__LAQ_ADHKAR__||[]).find(c=>c.id===adhkarCat);
 if(!cat)return;$("#adhkarDetailTitle").textContent=lang==="ar"?cat.ar:cat.en;
 let done=0,total=0;
 $("#adhkarList").innerHTML=cat.items.length?cat.items.map((it,i)=>{const key=cat.id+i,left=it.n-(counts[key]||0);
  total+=it.n;done+=Math.min(it.n,counts[key]||0);
  const isFav=favorites().some(f=>f.t===it.t);
  return`<div class="dhikr${left<=0?" done":""}"><button class="fav-btn${isFav?" on":""}" data-i="${i}" aria-label="favorite">${phIcon("heart")}</button>
  <p>${it.t}</p><small>${it.s||""}</small>
  <button class="btn count${left<=0?" done-btn":""}" data-k="${key}" data-n="${it.n}">${left<=0?"✓ ": ""}${digits(Math.max(left,0))} / ${digits(it.n)}</button></div>`}).join("")
  :`<p class="muted center">${t("noFav")}</p>`;
 $("#adhkarProgress").style.width=(total?done/total*100:0)+"%";
 $("#adhkarProgressText").textContent=t("completed")+" "+digits(done)+" "+t("ofWord")+" "+digits(total);
 $$("#adhkarList .count").forEach(b=>b.onclick=()=>{const k=b.dataset.k;
  counts[k]=Math.min(+b.dataset.n,(counts[k]||0)+1);store.set("adhkarCounts."+dayKey(),counts);
  if((typeof SET==="undefined"||SET.adhkarVibrate)&&navigator.vibrate&&counts[k]>=+b.dataset.n)navigator.vibrate(80);
  renderAdhkarDetail();renderAdhkarHome()});
 if(typeof SET!=="undefined"&&SET.adhkarDisplay==="one"){
  const cards=$$("#adhkarList .dhikr");let shown=false;
  cards.forEach(c=>{const done=c.classList.contains("done");
   c.style.display=(!done&&!shown)?"":"none";if(!done)shown=true});
  if(!shown&&cards.length)cards[cards.length-1].style.display=""}
 if(typeof applyAdhkarFont==="function")applyAdhkarFont();
 $$("#adhkarList .fav-btn").forEach(b=>b.onclick=()=>{const it=cat.items[+b.dataset.i];let fav=favorites();
  fav=fav.some(f=>f.t===it.t)?fav.filter(f=>f.t!==it.t):[...fav,it];
  store.set("favAdhkar",fav);renderAdhkarDetail();renderAdhkar()});}
$("#adhkarBack").onclick=()=>{$("#adhkarDetail").hidden=true;$("#adhkarHome").hidden=false;renderAdhkar()};
$("#adhkarSearch").oninput=()=>renderAdhkar();
$("#myAdhkarCard").onclick=()=>openAdhkarCat("__fav");
$("#tasbihCard").onclick=()=>openTool("tasbih");
$("#remindersToggle").onclick=async()=>{const v=!store.get("adhkarReminders",false);
 store.set("adhkarReminders",v);if(v)await requestNotify();renderAdhkar();armAdhkarReminders()};
let adhkarRemTimer=null;
function armAdhkarReminders(){clearInterval(adhkarRemTimer);if(!store.get("adhkarReminders",false))return;
 const check=()=>{if(!timings)return;const now=new Date(),mins=now.getHours()*60+now.getMinutes();
  const slot=mins>=prayerMins("Fajr")&&mins<prayerMins("Fajr")+60?"morning":
   mins>=prayerMins("Asr")&&mins<prayerMins("Maghrib")?"evening":null;
  if(slot&&store.get("adhkarReminded."+dayKey()+slot,false)!==true){
   store.set("adhkarReminded."+dayKey()+slot,true);
   const cat=(window.__LAQ_ADHKAR__||[]).find(c=>c.id===slot);
   if(cat&&"Notification"in window&&Notification.permission==="granted")
    navigator.serviceWorker.ready.then(reg=>reg.showNotification(lang==="ar"?cat.ar:cat.en,
     {body:lang==="ar"?"حان وقتها — اضغط للبدء":"Time for them — tap to start",tag:"adhkar-"+slot,icon:"icons/icon-192.png"})).catch(()=>{})}};
 check();adhkarRemTimer=setInterval(check,60000)}
/* nav + settings */
function showTab(id){$$(".tab").forEach(s=>s.classList.toggle("active",s.id==="tab-"+id));
 if(id==="quran"&&typeof renderQuranHero==="function")renderQuranHero();
 $("#appHeader").style.display=id==="home"?"":"none";
 document.querySelector("main").style.marginTop=id==="home"?"-34px":"0";
 const navId=id==="reader"?"quran":id;$$("#bottomNav button").forEach(b=>{const on=b.dataset.tab===navId;b.classList.toggle("active",on);
 const ic=b.querySelector("[data-ph]");if(ic)ic.innerHTML=phIcon(ic.dataset.ph,on?"fill":"regular")});window.scrollTo(0,0)}
$$("#bottomNav button").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
$("#readerBack").onclick=()=>showTab("quran");$("#readerPlay").onclick=()=>curSurah&&playSurah(curSurah);
$("#qSearch").oninput=e=>renderSurahs(e.target.value);
$("#sheetClose").onclick=()=>$("#sheet").hidden=true;
$("#sheetPlay").onclick=()=>playSurah(curSurah);
$("#sheetBookmark").onclick=()=>{const bm=store.get("bookmarks",[]);if(!bm.some(b=>b.n===curSurah&&b.a===curAyah))bm.push({n:curSurah,a:curAyah});store.set("bookmarks",bm);renderBookmarks()};
$("#sheetShare").onclick=()=>{const txt=$("#sheetAyah").textContent+" — "+surahName(curSurah)+" "+curAyah;
 if(navigator.share)navigator.share({text:txt});else navigator.clipboard&&navigator.clipboard.writeText(txt)};
$("#calPrev").onclick=()=>{calOffset--;renderCalendar()};$("#calNext").onclick=()=>{calOffset++;renderCalendar()};
$$("#themeSeg button").forEach(b=>b.onclick=()=>{theme=b.dataset.v;store.set("theme",theme);applyTheme()});
$$("#langSeg button").forEach(b=>b.onclick=()=>{lang=b.dataset.v;store.set("lang",lang);applyLang()});
$("#gpsBtn").onclick=()=>{if(!navigator.geolocation){$("#coordsLine").textContent=lang==="ar"?"الموقع غير متاح في هذا المتصفح":"Geolocation unavailable";return}
 navigator.geolocation.getCurrentPosition(p=>{loc={lat:p.coords.latitude,lon:p.coords.longitude,label:lang==="ar"?"موقعي الحالي":"My location"};store.set("loc",loc);fetchTimings()},
 ()=>{$("#coordsLine").textContent=lang==="ar"?"رُفض إذن الموقع؛ فعّله من إعدادات المتصفح أو اختر مدينة يدويًا":"Location denied; enable it in browser settings or pick a city"})};
$("#cityBtn").onclick=()=>{const c=$("#cityInput").value.trim();if(!c)return;
 /* "City, Country" supported; bare city defaults to Egypt as before */
 const parts=c.split(/[,،]/).map(s=>s.trim()).filter(Boolean);
 loc={city:parts[0],country:parts[1]||"Egypt",label:parts[0]};store.set("loc",loc);fetchTimings()};
const sel=$("#reciterSel");sel.innerHTML=RECITERS.map(r=>`<option value="${r[0]}">${r[1]}</option>`).join("");
sel.value=store.get("reciter","minshawi");sel.onchange=()=>store.set("reciter",sel.value);
const fr=$("#fontRange");fr.value=store.get("qfont",28);document.documentElement.style.setProperty("--qfont",fr.value+"px");
fr.oninput=()=>{document.documentElement.style.setProperty("--qfont",fr.value+"px");store.set("qfont",+fr.value)};
$("#versionLine").textContent=(lang==="ar"?"ليلة القدر · الإصدار ":"Laylat al-Qadr · Version ")+APP_VERSION+" ("+APP_BUILD+")";
/* ===== home tab: adhkar card, quick access, tools, ayah of day ===== */
function adhkarPeriod(){const now=new Date(),mins=now.getHours()*60+now.getMinutes();
 if(timings)return mins>=prayerMins("Fajr")&&mins<prayerMins("Dhuhr")?"morning":"evening";
 const h=now.getHours();return h>=5&&h<12?"morning":"evening"}
function adhkarProgress(id){const cat=(window.__LAQ_ADHKAR__||[]).find(c=>c.id===id);if(!cat)return{done:0,total:0,items:0};
 let done=0,total=0;cat.items.forEach((it,i)=>{total+=it.n;done+=Math.min(it.n,counts[id+i]||0)});
 return{done,total,items:cat.items.length}}
function renderAdhkarHome(){const cur=adhkarPeriod(),other=cur==="morning"?"evening":"morning";
 const cats=window.__LAQ_ADHKAR__||[],cat=cats.find(c=>c.id===cur),ocat=cats.find(c=>c.id===other);if(!cat)return;
 const p=adhkarProgress(cur),op=adhkarProgress(other);
 $("#adhkarTitle").textContent=lang==="ar"?cat.ar:cat.en;
 $("#adhkarCount").textContent=digits(p.items)+" "+t("dhikrUnit")+(p.done?" · "+digits(p.done)+"/"+digits(p.total):"");
 $("#adhkarIcon").innerHTML=phIcon(cur==="morning"?"sun-horizon":"cloud-moon");
 $("#adhkarRing").style.strokeDashoffset=226*(1-(p.total?p.done/p.total:0));
 $("#adhkarStart").onclick=()=>{showTab("adhkar");openAdhkarCat(cur)};
 $("#adhkarOther").innerHTML=`<span>${phIcon(other==="morning"?"sun-horizon":"cloud-moon")}${lang==="ar"?ocat.ar:ocat.en}</span><span class="muted">${digits(op.items)} ${t("dhikrUnit")}</span>`;
 $("#adhkarOther").onclick=()=>{showTab("adhkar");openAdhkarCat(other)};}
function renderQuick(){const items=[
 ["quran",phIcon("book-open-text"),()=>showTab("quran")],
 ["qibla",phIcon("compass"),()=>openTool("qibla")],
 ["adhkar",phIcon("hand-heart"),()=>showTab("adhkar")],
 ["tasbih",phIcon("fingerprint"),()=>openTool("tasbih")],
 ["khatma",phIcon("target"),()=>openTool("khatma")],
 ["mosques",phIcon("mosque"),()=>{const q=loc.lat?`mosque/@${loc.lat},${loc.lon},14z`:"mosque+near+me";
   window.open("https://www.google.com/maps/search/"+q,"_blank","noopener")}],
 ["library",phIcon("books"),()=>openTool("library")],
 ["prayerAlerts",phIcon("bell-ringing"),()=>openTool("notify")]];
 $("#quickGrid").innerHTML=items.map(([k,icon],i)=>`<button class="quick-item" data-i="${i}"><span class="q-circle">${icon}</span><small>${t(k)}</small></button>`).join("");
 $$("#quickGrid .quick-item").forEach(b=>b.onclick=()=>items[+b.dataset.i][2]());}
function openTool(id){showTab("tools");$$(".tool-panel").forEach(p=>p.hidden=p.id!=="tool-"+id);
 $("#toolsTitle").textContent=t(id==="notify"?"prayerAlerts":id);
 if(id==="qibla")renderQibla();if(id==="tasbih")renderTasbih();if(id==="khatma")renderKhatma();
 if(id==="library")renderLibrary();if(id==="notify")renderNotify();}
$("#toolsBack").onclick=()=>showTab("home");
$("#headerSettings").onclick=()=>{showTab("adhan");renderAdhanPage()};
$("#trackerMore").onclick=()=>{const h=$("#trackerHistory");h.hidden=!h.hidden;renderHistory();
 $("#trackerMore").textContent=h.hidden?t("showMore"):t("showLess")};
$("#trackerLog").onclick=()=>{const h=$("#trackerHistory");h.hidden=false;renderHistory();h.scrollIntoView({behavior:"smooth"})};
/* qibla */
function coords(){return loc.lat?{lat:loc.lat,lon:loc.lon}:{lat:30.0444,lon:31.2357}}
function qiblaBearing(lat,lon){const r=Math.PI/180,ka=21.4225*r,ko=39.8262*r,la=lat*r,d=(39.8262-lon)*r;
 const y=Math.sin(d),x=Math.cos(la)*Math.tan(ka)-Math.sin(la)*Math.cos(d);
 return(Math.atan2(y,x)/r+360)%360}
let heading=null;
function renderQibla(){const c=coords(),b=qiblaBearing(c.lat,c.lon);
 $("#compassDial").style.transform=`rotate(${b-(heading||0)}deg)`;
 $("#qiblaText").textContent=(lang==="ar"?"اتجاه القبلة من موقعك: ":"Qibla bearing: ")+digits(Math.round(b))+"°"+
  (heading===null?(lang==="ar"?" (من الشمال؛ حرّك الهاتف إن توفرت البوصلة)":" from north"):"");}
$("#qiblaGps").onclick=()=>{if(!navigator.geolocation)return;
 navigator.geolocation.getCurrentPosition(p=>{
 loc={lat:p.coords.latitude,lon:p.coords.longitude,label:lang==="ar"?"موقعي الحالي":"My location"};
 store.set("loc",loc);fetchTimings();renderQibla()},
 ()=>{$("#qiblaText").textContent=lang==="ar"?"رُفض إذن الموقع؛ الاتجاه محسوب من مدينتك الحالية":"Location denied; bearing uses your current city"})};
if(window.DeviceOrientationEvent)window.addEventListener("deviceorientationabsolute",e=>{
 if(e.alpha!==null){heading=360-e.alpha;if(!$("#tool-qibla").hidden)renderQibla()}});
/* tasbih */
const TASBIH=["سُبْحَانَ ٱللَّه","ٱلْحَمْدُ لِلَّه","ٱللَّهُ أَكْبَر","لَا إِلَٰهَ إِلَّا ٱللَّه","أَسْتَغْفِرُ ٱللَّه"];
let tasbih=store.get("tasbih",{i:0,count:0,total:0});
function renderTasbih(){$("#tasbihDhikr").textContent=TASBIH[tasbih.i];
 $("#tasbihCount").textContent=digits(tasbih.count);$("#tasbihTarget").textContent="/ "+digits(33);
 $("#tasbihTotal").textContent=(lang==="ar"?"المجموع الكلي: ":"Total: ")+digits(tasbih.total);}
$("#tasbihBtn").onclick=()=>{tasbih.count++;tasbih.total++;
 if(tasbih.count>=33){tasbih.count=0;tasbih.i=(tasbih.i+1)%TASBIH.length;if(navigator.vibrate)navigator.vibrate(120)}
 store.set("tasbih",tasbih);renderTasbih()};
$("#tasbihNext").onclick=()=>{tasbih.i=(tasbih.i+1)%TASBIH.length;tasbih.count=0;store.set("tasbih",tasbih);renderTasbih()};
$("#tasbihReset").onclick=()=>{tasbih.count=0;store.set("tasbih",tasbih);renderTasbih()};
/* khatma */
let khatma=store.get("khatma",{page:0,days:30});
function renderKhatma(){$("#khatmaPage").value=khatma.page;$("#khatmaDays").value=khatma.days;
 const pct=Math.round(khatma.page/604*100);$("#khatmaBar").style.width=pct+"%";
 $("#khatmaText").textContent=digits(khatma.page)+" / "+digits(604)+" "+t("page")+" · "+digits(pct)+"٪";
 const left=604-khatma.page;$("#khatmaPlan").textContent=left<=0?(lang==="ar"?"أتممت الختمة، تقبل الله":"Khatma complete"):
  (lang==="ar"?"المتبقي ":"Left ")+digits(left)+" "+t("page")+" · "+digits(Math.ceil(left/Math.max(khatma.days,1)))+" "+
  (lang==="ar"?"صفحة يوميًا للإنهاء في ":"pages/day to finish in ")+digits(khatma.days)+(lang==="ar"?" يوم":" days");}
$("#khatmaPage").oninput=e=>{khatma.page=Math.min(604,Math.max(0,+e.target.value||0));store.set("khatma",khatma);renderKhatma()};
$("#khatmaDays").oninput=e=>{khatma.days=Math.min(365,Math.max(1,+e.target.value||30));store.set("khatma",khatma);renderKhatma()};
/* library */
function renderLibrary(){const links=[
 ["القرآن الكريم — مجمع الملك فهد","https://qurancomplex.gov.sa"],
 ["الدرر السنية — الموسوعة الحديثية","https://dorar.net"],
 ["Sunnah.com — الحديث بترجماته","https://sunnah.com"],
 ["إسلام ويب — الفتاوى والمقالات","https://www.islamweb.net"],
 ["مواقيت الصلاة — Aladhan","https://aladhan.com"]];
 $("#libraryList").innerHTML=links.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a>${phIcon("arrow-square-out")}</li>`).join("");}
/* ayah of the day */
const AYAH_DAY=[[2,152],[2,186],[3,139],[13,28],[14,7],[16,97],[29,69],[39,53],[40,60],[55,13],[65,3],[78,42],[94,6],[112,1],[2,255],[18,10],[21,87],[33,56],[42,19],[57,4]];
let ayahDayRef=null;
async function renderAyahDay(){const now=new Date(),start=new Date(now.getFullYear(),0,0);
 const doy=Math.floor((now-start)/864e5);const[n,a]=AYAH_DAY[doy%AYAH_DAY.length];ayahDayRef=[n,a];
 try{if(!window.__LAQ_TX||!window.__LAQ_TX[n])await loadScript(`data/text/${n}.js`);
  $("#ayahDayText").textContent=window.__LAQ_TX[n][a-1];
  $("#ayahDayRef").textContent=(lang==="ar"?"سورة ":"Surah ")+surahName(n)+" ("+digits(n)+":"+digits(a)+")";
 }catch(e){$("#ayahDayText").textContent="—"}}
$("#ayahDayCard").onclick=()=>ayahDayRef&&openSurah(ayahDayRef[0],ayahDayRef[1]);

/* ===== settings + adhan ===== */
const SET=Object.assign({simple:false,detectMove:true,track:true,persistent:false,
 adhan:{Fajr:true,Dhuhr:true,Asr:true,Maghrib:true,Isha:true},fajrSeparate:true,muezzin:"beautiful",
 volume:90,preReminder:10,method:5,madhab:0,hijriAdjust:0,pageColor:"dark",screenDua:false,screenDuaEvery:15,
 hiddenAdhkar:[],sunriseNotif:true,extraReminders:[],extraSound:"notif",fontWeight:"normal",readingMode:"scroll",pageDesign:"simple",quranLang:"ar",ayahReciter:"minshawi-mj",juzTitles:false,widgetTab:"prayer",widgetTheme:"sky",duaEvery:10,
 screenDuaDuration:12,quietStart:"23:00",quietEnd:"05:00",quietHours:false,pausePrayer:true,screenDuaCat:"nabawi",
 adhkarMorningRem:true,adhkarEveningRem:true,adhkarDisplay:"list",adhkarFont:16,adhkarVibrate:true,adhkarLang:"ar",
 autoLocation:true,highLat:"angle",timezone:"Africa/Cairo",offsets:{},fajrAngle:19.5,ishaAngle:17.5,fixedIsha:false,fixedIshaMins:90},store.get("settings",{}));
const saveSet=()=>store.set("settings",SET);
const ADHAN_SRC={beautiful:"audio/adhan.mp3",
 "fajr-malmo":"https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b1/Eid_al-Fitr_Fajr_azan_at_Malm%C3%B6_Mosque_-_19_August_2012.webm/Eid_al-Fitr_Fajr_azan_at_Malm%C3%B6_Mosque_-_19_August_2012.webm.240p.vp9.webm"};
const adhanAudio=new Audio();adhanAudio.preload="auto";
function playAdhan(prayer){const fajr=prayer==="Fajr"&&SET.fajrSeparate;
 adhanAudio.src=fajr?ADHAN_SRC["fajr-malmo"]:ADHAN_SRC[SET.muezzin];
 adhanAudio.volume=SET.volume/100;adhanAudio.currentTime=0;
 return adhanAudio.play().catch(()=>notifyPrayer(prayer,true));}
function stopAdhan(){adhanAudio.pause();adhanAudio.currentTime=0}
async function notifyPrayer(prayer,forAdhan){const ar=(PRAYERS.find(p=>p[0]===prayer)||[])[1]||prayer;
 const title=forAdhan?(lang==="ar"?"حان وقت صلاة ":"Time for ")+(lang==="ar"?ar:prayer):(lang==="ar"?"اقتربت صلاة ":"Soon: ")+(lang==="ar"?ar:prayer);
 const body=forAdhan?(lang==="ar"?"اضغط لتشغيل الأذان كاملًا":"Tap to play the full adhan"):"";
 try{const reg=await navigator.serviceWorker.ready;
  await reg.showNotification(title,{body,tag:"prayer-"+prayer,renotify:true,requireInteraction:forAdhan,
   data:{adhan:forAdhan?prayer:null},icon:"icons/icon-192.png"});
 }catch(e){if("Notification"in window&&Notification.permission==="granted")new Notification(title,{body})}}
let alertTimers=[];
function scheduleAlerts(){alertTimers.forEach(clearTimeout);alertTimers=[];if(!timings)return;
 const now=new Date(),nowMs=now.getTime();
 PRAYERS.filter(([k])=>k!=="Sunrise").forEach(([k])=>{const[a,b]=timings[k].split(":").map(Number);
  const at=new Date(now);at.setHours(a,b,0,0);
  if(SET.adhan[k]&&at.getTime()>nowMs)alertTimers.push(setTimeout(()=>{playAdhan(k);notifyPrayer(k,true)},at-nowMs));
  if(SET.preReminder>0){const pre=at.getTime()-SET.preReminder*60000;
   if(pre>nowMs)alertTimers.push(setTimeout(()=>notifyPrayer(k,false),pre-nowMs))}});
 if(SET.sunriseNotif&&timings.Sunrise){const[a,b]=timings.Sunrise.split(":").map(Number);const at=new Date(now);at.setHours(a,b,0,0);
  if(at.getTime()>nowMs)alertTimers.push(setTimeout(()=>notifyPrayer("Sunrise",false),at-nowMs))}
 (SET.extraReminders||[]).forEach(r=>{if(!timings[r.prayer])return;const[a,b]=timings[r.prayer].split(":").map(Number);
  const at=new Date(now);at.setHours(a,b,0,0);const when=at.getTime()+(r.when==="after"?1:-1)*r.mins*60000;
  if(when>nowMs)alertTimers.push(setTimeout(()=>{if(SET.extraSound==="adhan")playAdhan(r.prayer);if(SET.extraSound!=="silent")notifyPrayer(r.prayer,false)},when-nowMs))});
 if(SET.persistent&&"Notification"in window&&Notification.permission==="granted"){
  const next=nextPrayerInfo();navigator.serviceWorker.ready.then(reg=>reg.showNotification(
   (lang==="ar"?"الصلاة القادمة: ":"Next: ")+(lang==="ar"?next.ar:next.k)+" "+fmtTime(timings[next.k]),
   {tag:"next-prayer",silent:true,icon:"icons/icon-192.png"})).catch(()=>{})}
 if(navigator.serviceWorker&&navigator.serviceWorker.controller)
  navigator.serviceWorker.controller.postMessage({type:"schedule",timings,adhan:SET.adhan,preReminder:SET.preReminder,lang});}
/* offline prayer calculation (PrayTimes-style solar math) */
function tzOffsetHours(tz,date=new Date()){try{
 const p=new Intl.DateTimeFormat("en-US",{timeZone:tz,hour12:false,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(date);
 const o={};p.forEach(x=>o[x.type]=+x.value);
 return (Date.UTC(o.year,o.month-1,o.day,o.hour%24,o.minute,o.second)-date.getTime())/36e5}catch(e){return -date.getTimezoneOffset()/60}}
function calcTimingsOffline(lat,lon,date=new Date(),method=5,madhab=0,tzHours=null){
 const METHODS={5:[19.5,17.5],3:[18,17],2:[15,15],4:[18.5,null],1:[18,18],13:[18,17]};
 const[fajrAng,ishaAng]=METHODS[method]||METHODS[5];const r=Math.PI/180;
 const jd=date.getTime()/864e5+2440587.5-lon/360;
 const D=jd-2451545,g=(357.529+0.98560028*D)%360,q=(280.459+0.98564736*D)%360;
 const L=(q+1.915*Math.sin(g*r)+0.02*Math.sin(2*g*r))%360,e=23.439-0.00000036*D;
 const RA=Math.atan2(Math.cos(e*r)*Math.sin(L*r),Math.cos(L*r))/r/15;
 const decl=Math.asin(Math.sin(e*r)*Math.sin(L*r))/r;
 const eqt=q/15-((RA%24)+24)%24;const noon=12-eqt-date.getTimezoneOffset()/60*-1-lon/15+ (date.getTimezoneOffset()/-60)*0;
 const tz=tzHours===null?-date.getTimezoneOffset()/60:tzHours;const midday=12+tz-lon/15-eqt;
 const hourAngle=alt=>{const c=(Math.sin(alt*r)-Math.sin(decl*r)*Math.sin(lat*r))/(Math.cos(decl*r)*Math.cos(lat*r));
  return Math.acos(Math.min(1,Math.max(-1,c)))/r/15};
 const asrAlt=Math.atan(1/((madhab?2:1)+Math.tan(Math.abs(lat-decl)*r)))/r;
 const fmt=h=>{h=((h%24)+24)%24;const H=Math.floor(h),M=Math.round((h-H)*60);
  return String(H+(M===60?1:0)).padStart(2,"0")+":"+String(M%60).padStart(2,"0")};
 return{Fajr:fmt(midday-hourAngle(-fajrAng)),Sunrise:fmt(midday-hourAngle(-0.833)),
  Dhuhr:fmt(midday+0.02),Asr:fmt(midday+hourAngle(asrAlt)),Maghrib:fmt(midday+hourAngle(-0.833)),
  Isha:ishaAng?fmt(midday+hourAngle(-ishaAng)):fmt(midday+hourAngle(-0.833)+1.5)}}
function switchEl(id,val,fn){const el=$(id);el.classList.toggle("on",!!val);el.setAttribute("aria-checked",!!val);
 el.onclick=()=>{const v=!el.classList.contains("on");el.classList.toggle("on",v);fn(v)}}
function renderSettings(){
 document.body.classList.toggle("simple",SET.simple);
 $$("#themeSeg button").forEach(b=>b.classList.toggle("active",b.dataset.v===theme));
 switchEl("#simpleToggle",SET.simple,v=>{SET.simple=v;saveSet();document.body.classList.toggle("simple",v)});
 switchEl("#detectMoveToggle",SET.detectMove,v=>{SET.detectMove=v;saveSet();if(v)checkMove()});
 switchEl("#trackToggle",SET.track,v=>{SET.track=v;saveSet();applyTrack()});
 switchEl("#persistentToggle",SET.persistent,async v=>{SET.persistent=v;saveSet();
  if(v)await requestNotify();scheduleAlerts()});
 switchEl("#fajrAdhanToggle",SET.fajrSeparate,v=>{SET.fajrSeparate=v;saveSet()});
 switchEl("#screenDuaToggle",SET.screenDua,v=>{SET.screenDua=v;saveSet();armScreenDua()});
 const on=Object.values(SET.adhan).filter(Boolean).length;
 $("#adhanSummary").textContent=lang==="ar"?`الأذان مفعّل لـ ${digits(on)} من ${digits(5)}`:`Adhan on for ${on} of 5`;
 $("#adhanToggles").innerHTML=PRAYERS.filter(([k])=>k!=="Sunrise").map(([k,ar])=>
  `<label class="field"><span>${lang==="ar"?ar:k} · <bdi>${timings?fmtTime(timings[k]):""}</bdi></span>
   <button class="switch${SET.adhan[k]?" on":""}" data-prayer="${k}" role="switch"><i></i></button></label>`).join("");
 $$("#adhanToggles .switch").forEach(b=>b.onclick=()=>{SET.adhan[b.dataset.prayer]=!SET.adhan[b.dataset.prayer];
  saveSet();renderSettings();scheduleAlerts()});
 $("#muezzinSel").value=SET.muezzin;$("#adhanVolume").value=SET.volume;
 $("#preReminderSel").value=String(SET.preReminder);
 $("#methodSel").value=String(SET.method);$("#madhabSel").value=String(SET.madhab);
 $("#calcSummary").textContent=$("#methodSel").selectedOptions[0].textContent;
 $("#pageColorSel").value=SET.pageColor;applyPageColor();
 $("#screenDuaEvery").value=String(SET.screenDuaEvery);
 $$("#hijriSeg button").forEach(b=>b.classList.toggle("active",+b.dataset.v===SET.hijriAdjust));
 $("#hijriPreview").textContent=hijriText();
 $("#coordsLine").textContent=loc.lat?digits(loc.lat.toFixed(4))+", "+digits(loc.lon.toFixed(4)):"";
 const cats=window.__LAQ_ADHKAR__||[];
 $("#adhkarCatToggles").innerHTML=cats.map(c=>`<label class="field"><span>${lang==="ar"?c.ar:c.en}</span>
  <button class="switch${SET.hiddenAdhkar.includes(c.id)?"":" on"}" data-cat="${c.id}" role="switch"><i></i></button></label>`).join("");
 $$("#adhkarCatToggles .switch").forEach(b=>b.onclick=()=>{const id=b.dataset.cat;
  SET.hiddenAdhkar=SET.hiddenAdhkar.includes(id)?SET.hiddenAdhkar.filter(x=>x!==id):[...SET.hiddenAdhkar,id];
  saveSet();renderSettings();renderAdhkar()});
 renderPerms();renderStars();
 $("#aboutText").textContent=lang==="ar"?"ليلة القدر — الصلاة والقرآن والأدعية والأذكار. معاينة إعادة تصميم محلية؛ الأفكار والطلبات مرحب بها دائمًا.":
  "Laylat al-Qadr — prayer, Quran, duas and adhkar. Local redesign preview.";
 $("#licenseList").innerHTML=[
  ["الأذان الكامل — Beautiful adhan, Adam-synagda — CC0 1.0","https://commons.wikimedia.org/wiki/File:Beautiful_adhan.ogg"],
  ["أذان الفجر — Islamic Center Malmö — CC BY 3.0","https://commons.wikimedia.org/wiki/File:Eid_al-Fitr_Fajr_azan_at_Malm%C3%B6_Mosque_-_19_August_2012.webm"],
  ["مواقيت الصلاة — Aladhan API","https://aladhan.com"],
  ["تلاوات — mp3quran.net","https://mp3quran.net"],
  ["خط Cairo — Google Fonts (OFL)","https://fonts.google.com"],
  ["أيقونات Phosphor Icons — MIT","https://phosphoricons.com"],
  ["خرائط المساجد — Google Maps","https://www.google.com/maps"]]
  .map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("");}
function applyTrack(){const card=$(".tracker");if(card)card.style.display=SET.track?"":"none"}
function applyPageColor(){const a=$("#ayahs");a.classList.remove("page-sepia","page-light");
 if(SET.pageColor!=="dark")a.classList.add("page-"+SET.pageColor)}
async function requestNotify(){if(!("Notification"in window))return"unsupported";
 if(Notification.permission==="default")await Notification.requestPermission();
 return Notification.permission}
function renderNotify(){$("#notifyStatus").textContent=! ("Notification"in window)?"—":
  Notification.permission==="granted"?(lang==="ar"?"التنبيهات مفعّلة":"Alerts enabled"):
  Notification.permission==="denied"?(lang==="ar"?"التنبيهات مرفوضة من المتصفح؛ فعّلها من إعدادات الموقع":"Alerts blocked in browser settings"):
  (lang==="ar"?"لم تُفعّل بعد":"Not enabled yet");}
$("#notifyEnable").onclick=async()=>{await requestNotify();renderNotify();scheduleAlerts()};
$("#notifyTest").onclick=()=>notifyPrayer(nextPrayerInfo().k,true);
$("#adhanPerm").onclick=async()=>{await requestNotify();renderPerms();scheduleAlerts()};
$("#adhanTest").onclick=()=>playAdhan("Dhuhr");
$("#adhanTestFajr").onclick=()=>playAdhan("Fajr");
$("#adhanStop").onclick=stopAdhan;
$("#muezzinSel").onchange=e=>{SET.muezzin=e.target.value;saveSet()};
$("#adhanVolume").oninput=e=>{SET.volume=+e.target.value;adhanAudio.volume=SET.volume/100;saveSet()};
$("#preReminderSel").onchange=e=>{SET.preReminder=+e.target.value;saveSet();scheduleAlerts()};
$("#methodSel").onchange=e=>{SET.method=+e.target.value;saveSet();store.set("timings",null);fetchTimings();renderSettings()};
$("#madhabSel").onchange=e=>{SET.madhab=+e.target.value;saveSet();store.set("timings",null);fetchTimings()};
$("#pageColorSel").onchange=e=>{SET.pageColor=e.target.value;saveSet();applyPageColor()};
$("#screenDuaEvery").onchange=e=>{SET.screenDuaEvery=+e.target.value;saveSet();armScreenDua()};
$$("#hijriSeg button").forEach(b=>b.onclick=()=>{SET.hijriAdjust=+b.dataset.v;saveSet();
 $("#headerDate").textContent=hijriText();renderCalendar();renderSettings()});
$$(".set-row[data-panel]").forEach(b=>b.onclick=()=>{const p=$("#"+b.dataset.panel);
 const was=p.hidden;$$(".set-panel").forEach(x=>x.hidden=true);p.hidden=!was;renderSettings()});
function renderPerms(){const rows=[[lang==="ar"?"الإشعارات":"Notifications",
   "Notification"in window?Notification.permission:"—"],
  [lang==="ar"?"الموقع":"Location",loc.lat?(lang==="ar"?"مفعّل":"on"):(lang==="ar"?"مدينة يدوية":"manual city")],
  [lang==="ar"?"المنبه الدقيق":"Exact alarm",lang==="ar"?"غير متاح في PWA — انظر ملحوظة الأذان":"Not available in PWA"]];
 $("#permList").innerHTML=rows.map(([n,v])=>`<li><span>${n}</span><bdi>${v}</bdi></li>`).join("")+
  `<li><button class="btn ghost" id="permNotify">${t("enableAlerts")}</button>
   <button class="btn ghost" id="permGps">${t("useGps")}</button></li>`;
 $("#permNotify").onclick=async()=>{await requestNotify();renderPerms();scheduleAlerts()};
 $("#permGps").onclick=()=>$("#gpsBtn").click();}
function renderStars(){const r=store.get("rating",0);
 $("#stars").innerHTML=[1,2,3,4,5].map(i=>`<button data-i="${i}" class="${i<=r?"on":""}">${phIcon("star")}</button>`).join("");
 $$("#stars button").forEach(b=>b.onclick=()=>{store.set("rating",+b.dataset.i);renderStars()});}
$("#shareApp").onclick=()=>{const txt=lang==="ar"?"تطبيق ليلة القدر — الصلاة والقرآن والأدعية والأذكار":"Laylat al-Qadr app";
 if(navigator.share)navigator.share({text:txt,url:location.href});
 else navigator.clipboard&&navigator.clipboard.writeText(txt+" "+location.href)};
$("#copyNextPrayer").onclick=()=>{if(!timings)return;const n=nextPrayerInfo();
 navigator.clipboard&&navigator.clipboard.writeText((lang==="ar"?n.ar:n.k)+" "+fmtTime(timings[n.k]))};
$("#tourBtn").onclick=()=>{const steps=[["home",lang==="ar"?"الرئيسية: الصلاة القادمة وتتبع الصلوات والأذكار":"Home: next prayer, tracker, adhkar"],
 ["calendar",lang==="ar"?"التقويم الهجري والمناسبات":"Hijri calendar and events"],
 ["quran",lang==="ar"?"القرآن: ١١٤ سورة بتلاوة وتفسير":"Quran: 114 surahs, recitation, tafsir"],
 ["adhkar",lang==="ar"?"الأدعية والأذكار بعدّاد":"Duas and adhkar with counter"],
 ["settings",lang==="ar"?"الإعدادات: المظهر والأذان والتنبيهات":"Settings: theme, adhan, alerts"]];
 let i=0;const box=document.createElement("div");box.id="tourBox";
 const draw=()=>{box.innerHTML=`<div class="sheet-card"><h3>${steps[i][1]}</h3>
  <p class="muted">${digits(i+1)} / ${digits(steps.length)}</p>
  <button class="btn" id="tourNext">${i<steps.length-1?(lang==="ar"?"التالي":"Next"):(lang==="ar"?"إنهاء":"Done")}</button></div>`;
  showTab(steps[i][0]);box.querySelector("#tourNext").onclick=()=>{i++;
   if(i>=steps.length){box.remove();showTab("settings")}else draw()}};
 document.body.appendChild(box);draw()};
let duaTimer=null;
function showScreenDua(force){if(!force&&SET.quietHours){const n=new Date(),cur=n.getHours()*60+n.getMinutes();
  const[h1,m1]=SET.quietStart.split(":").map(Number),[h2,m2]=SET.quietEnd.split(":").map(Number);
  const s=h1*60+m1,e=h2*60+m2;if(s<=e?(cur>=s&&cur<e):(cur>=s||cur<e))return}
 if(!force&&SET.pausePrayer&&timings){const n=new Date(),cur=n.getHours()*60+n.getMinutes();
  if(PRAYERS.some(([k])=>k!=="Sunrise"&&Math.abs(prayerMins(k)-cur)<=10))return}
 const cats=(window.__LAQ_ADHKAR__||[]).filter(c=>c.id===(SET.screenDuaCat||"nabawi"));
 const items=cats.flatMap(c=>c.items);if(!items.length)return;
 const it=items[Math.floor(Math.random()*items.length)];
 let toast=$("#duaToast");if(!toast){toast=document.createElement("div");toast.id="duaToast";document.body.appendChild(toast)}
 toast.textContent=it.t;toast.hidden=false;toast.onclick=()=>toast.hidden=true;
 setTimeout(()=>toast.hidden=true,(SET.screenDuaDuration||12)*1000)}
function armScreenDua(){clearInterval(duaTimer);if(!SET.screenDua)return;
 duaTimer=setInterval(()=>showScreenDua(false),SET.screenDuaEvery*60000)}
$("#adhanBack").onclick=()=>history.back();
$("#muezzinPlay").onclick=()=>playAdhan("Dhuhr");
$("#adhanPageStop").onclick=()=>stopAdhan();
$("#muezzinSel2").onchange=e=>{SET.muezzin=e.target.value;saveSet();renderAdhanPage();renderSettings()};
$("#extraSound").onchange=e=>{SET.extraSound=e.target.value;saveSet();scheduleAlerts()};
$("#extraAdd").onclick=()=>{
 const names=PRAYERS.map(([k,ar],i)=>digits(i+1)+" "+ar).join("، ");
 const pick=prompt("اختر الصلاة برقمها:\n"+names,"1");if(pick===null)return;
 const p=PRAYERS[parseInt(pick.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)))-1];if(!p)return;
 const mins=prompt("قبلها بكام دقيقة؟ (رقم سالب يعني بعدها)","10");if(mins===null)return;
 const m=parseInt(String(mins).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)));if(!m)return;
 SET.extraReminders=SET.extraReminders||[];
 SET.extraReminders.push({prayer:p[0],mins:Math.abs(m),when:m<0?"after":"before"});
 saveSet();renderAdhanPage();scheduleAlerts()};

/* ===== mushaf settings page ===== */
const PAGE_COLORS=[["app","التطبيق","transparent"],["light","فاتح","#ffffff"],["sepia","سيبيا","#f3e9d2"],["dark","داكن","#14161a"],["green","أخضر","#e3f2e4"],["blue","أزرق","#e1eefb"],["pink","وردي","#fbe4ee"]];
function applyMushaf(){
 const a=$("#ayahs"),pv=$("#mushafPreview");
 const col=(PAGE_COLORS.find(c=>c[0]===SET.pageColor)||PAGE_COLORS[0])[2];
 [a,pv].forEach(el=>{if(!el)return;el.style.background=col==="transparent"?"":col;
  el.style.color=col==="transparent"?"":(SET.pageColor==="dark"?"#f2ead8":"#2b2118");
  el.style.fontWeight=SET.fontWeight==="bold"?"700":"400";
  el.style.border=SET.pageDesign==="frame"?"3px double var(--gold)":"";
  el.style.borderRadius="22px";el.style.padding=col==="transparent"&&el===a?"":"18px"});
 if(a){a.classList.toggle("mode-page",SET.readingMode==="page");
  a.querySelectorAll(".ayah-tafsir").forEach(e=>e.remove());
  if(SET.readingMode==="tafsir"&&curSurah){loadScript(`data/tafsir/muyassar/${curSurah}.js`).then(()=>{
   const tf=(window.__LAQ_TFM||{})[curSurah]||[];
   a.querySelectorAll(".a").forEach((el,i)=>{const d=document.createElement("span");
    d.className="ayah-tafsir";d.textContent=tf[i]||"";el.after(d)})}).catch(()=>{})}}
 const pv2=$("#mushafPreview");if(pv2)pv2.style.fontSize=store.get("qfont",20)+"px";
}
function segWire(id,key,after){$$(id+" button").forEach(b=>{
 b.classList.toggle("active",b.dataset.v===String(SET[key]));
 b.onclick=()=>{SET[key]=b.dataset.v;saveSet();segWire(id,key,after);applyMushaf();if(after)after()}})}
function renderMushaf(){
 const f=$("#mushafFont");f.value=store.get("qfont",20);
 $("#mushafFontVal").textContent=digits(f.value);
 f.oninput=()=>{store.set("qfont",+f.value);
  document.documentElement.style.setProperty("--qfont",f.value+"px");
  $("#mushafFontVal").textContent=digits(f.value);applyMushaf();
  const fr=$("#fontRange");if(fr)fr.value=f.value};
 segWire("#mushafWeight","fontWeight");segWire("#readingMode","readingMode");
 segWire("#pageDesign","pageDesign");segWire("#quranLang","quranLang",()=>renderSurahs($("#qSearch").value));
 $("#pageColors").innerHTML=PAGE_COLORS.map(([v,ar,c])=>
  `<button class="page-color${SET.pageColor===v?" active":""}" data-v="${v}">
   <span class="pc-dot" style="background:${c==="transparent"?"var(--card)":c}">${SET.pageColor===v?"✓":""}</span><small>${ar}</small></button>`).join("");
 $$("#pageColors .page-color").forEach(b=>b.onclick=()=>{SET.pageColor=b.dataset.v;saveSet();
  const sel=$("#pageColorSel");if(sel)sel.value=["dark","sepia","light"].includes(SET.pageColor)?SET.pageColor:"dark";
  renderMushaf();applyMushaf()});
 const sel=$("#ayahReciterSel");
 sel.innerHTML=RECITERS.map(r=>`<option value="${r[0]}">${r[1]}</option>`).join("");
 sel.value=SET.ayahReciter||"minshawi-mj";
 $("#ayahReciterName").textContent=(RECITERS.find(r=>r[0]===sel.value)||RECITERS[0])[1];
 sel.onchange=()=>{SET.ayahReciter=sel.value;saveSet();store.set("reciter",sel.value);renderMushaf()};
 switchEl("#juzTitlesToggle",SET.juzTitles,v=>{SET.juzTitles=v;saveSet();renderSurahs($("#qSearch").value)});
 applyMushaf();
}
$("#openMushaf").onclick=()=>{showTab("mushaf");renderMushaf()};
$("#mushafBack").onclick=()=>history.back();

/* ===== widget sheet ===== */
function duaPool(){const cats=window.__LAQ_ADHKAR__||[];
 const c=cats.find(x=>x.id==="nabawi")||cats.find(x=>x.id==="quran-duas");
 return c?c.items.map(i=>i.t):["اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ."]}
function renderWidget(){
 segWire("#widgetTabs","widgetTab",renderWidget);
 $("#widgetPrayer").hidden=SET.widgetTab!=="prayer";
 $("#widgetDua").hidden=SET.widgetTab!=="dua";
 const next=timings?nextPrayerInfo():null;
 const themes=[["sky","سماء","linear-gradient(180deg,#14665a,#0d3b36)","#fff"],
  ["light","فاتح","#ffffff","#1c2224"],["dark","داكن","#14161a","#fff"]];
 $("#widgetThemes").innerHTML=themes.map(([v,ar,bg,fg])=>
  `<button class="widget-theme${SET.widgetTheme===v?" active":""}" data-v="${v}">
   <span class="wt-preview" style="background:${bg};color:${fg}">
    <b>${next?(lang==="ar"?next.ar:next.k):"العصر"}</b>
    <bdi>${timings?fmtTime(timings[next.k]):"٢:٤٣ م"}</bdi>
    <small>${hijriText()}</small></span><small>${ar}</small></button>`).join("");
 $$("#widgetThemes .widget-theme").forEach(b=>b.onclick=()=>{SET.widgetTheme=b.dataset.v;saveSet();renderWidget()});
 const pool=duaPool(),bucket=Math.floor(Date.now()/((SET.duaEvery||10)*60000));
 $("#duaWidgetText").textContent=pool[bucket%pool.length];
 const opts=[[5,"٥ دقائق"],[10,"١٠ دقائق"],[15,"١٥ دقيقة"],[30,"٣٠ دقيقة"],[60,"ساعة"],[180,"٣ ساعات"],[360,"٦ ساعات"],[1440,"يوم"]];
 $("#duaEvery").innerHTML=opts.map(([v,ar])=>
  `<button class="chip${SET.duaEvery===v?" active":""}" data-v="${v}">${ar}</button>`).join("");
 $$("#duaEvery .chip").forEach(b=>b.onclick=()=>{SET.duaEvery=+b.dataset.v;saveSet();renderWidget()});
 const kind=SET.widgetTab==="dua"?"الأدعية":"مواقيت الصلاة";
 $("#widgetSteps").innerHTML=["اضغط مطولًا على الشاشة الرئيسية","اضغط على 'الودجتات'",
  `ابحث عن 'ليلة القدر' واختر '${kind}'`,"اسحبه إلى الشاشة الرئيسية",
  "لإعطاء ودجت واحد سمة خاصة به، اضغط عليه مطولًا ثم اضغط على أيقونة الإعدادات"]
  .map(s=>`<li>${s}</li>`).join("");
}
$("#openWidget").onclick=()=>{showTab("widget");renderWidget()};
$("#widgetBack").onclick=()=>history.back();
$("#widgetDone").onclick=()=>history.back();

/* ===== permissions page ===== */
async function permState(name){
 try{if(navigator.permissions&&navigator.permissions.query){
  const s=await navigator.permissions.query({name});return s.state}}catch(e){}
 if(name==="notifications"&&"Notification"in window)
  return Notification.permission==="granted"?"granted":Notification.permission==="denied"?"denied":"prompt";
 return "prompt"}
async function renderPermsPage(){
 const loc=await permState("geolocation"),not=await permState("notifications");
 const mark=(id,st)=>{const el=$(id);el.textContent=st==="granted"?"✓":st==="denied"?"✕":"!";
  el.className="perm-check "+st;el.title=st};
 mark("#permLocationState",loc);mark("#permNotifyState",not);
 $("#permNote").textContent=(loc==="denied"||not==="denied")
  ?"إذن مرفوض: فعّله من إعدادات المتصفح/التطبيق ثم ارجع هنا."
  :"اضغط على أي إذن لطلبه. العلامة تعكس الحالة الحقيقية من النظام.";
}
$("#openPerms").onclick=()=>{showTab("perms");renderPermsPage()};
$("#permsBack").onclick=()=>history.back();
$("#permLocation").onclick=()=>{
 if(window.AndroidAdhan&&AndroidAdhan.requestLocation)AndroidAdhan.requestLocation();
 if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>{
  loc={lat:p.coords.latitude,lon:p.coords.longitude,label:lang==="ar"?"موقعي الحالي":"My location"};
  store.set("loc",loc);fetchTimings();renderPermsPage()},()=>renderPermsPage())};
$("#permNotifyRow").onclick=async()=>{
 if(window.AndroidAdhan&&AndroidAdhan.requestNotifications)AndroidAdhan.requestNotifications();
 if(window.AndroidAdhan&&AndroidAdhan.openExactAlarmSettings)AndroidAdhan.openExactAlarmSettings();
 await requestNotify();renderPermsPage();scheduleAlerts()};

/* ===== settings subpages: hijri / screen dua / adhkar / calc ===== */
$$(".sub-back").forEach(b=>b.onclick=()=>history.back());
const fld=(label,inner)=>`<label class="field"><span>${label}</span>${inner}</label>`;
const sw=(id,on)=>`<button class="switch${on?" on":""}" id="${id}" role="switch"><i></i></button>`;
const selEl=(id,opts,val)=>`<select id="${id}" class="inline-sel">${opts.map(([v,t])=>
 `<option value="${v}"${String(v)===String(val)?" selected":""}>${t}</option>`).join("")}</select>`;
function wireSwitch(id,key,after){const el=$("#"+id);if(!el)return;
 el.onclick=()=>{SET[key]=!SET[key];el.classList.toggle("on",SET[key]);saveSet();if(after)after()}}
function wireSel(id,key,num,after){const el=$("#"+id);if(!el)return;
 el.onchange=()=>{SET[key]=num?+el.value:el.value;saveSet();if(after)after()}}
function renderHijri(){
 $("#hijriBody").innerHTML=`<div class="card"><p class="center" style="font-size:20px;font-weight:700">${hijriText()}</p>
  <div class="seg" id="hijriSeg2">${[-2,-1,0,1,2].map(v=>
   `<button data-v="${v}" class="${SET.hijriAdjust===v?"active":""}">${v>0?"+"+digits(v):digits(v)}</button>`).join("")}</div>
  <p class="muted">صحّح التاريخ الهجري لبلدك بيوم أو يومين.</p></div>`;
 $$("#hijriSeg2 button").forEach(b=>b.onclick=()=>{SET.hijriAdjust=+b.dataset.v;saveSet();
  $("#headerDate").textContent=hijriText();renderCalendar();renderHijri()});}
function renderScreenDua(){
 const cats=(window.__LAQ_ADHKAR__||[]).map(c=>[c.id,lang==="ar"?c.ar:c.en]);
 $("#screenduaBody").innerHTML=`<div class="card list-card">
  ${fld("تفعيل أدعية على الشاشة",sw("sdOn",SET.screenDua))}
  ${fld("كل (دقائق)",selEl("sdEvery",[[5,"٥"],[10,"١٠"],[15,"١٥"],[30,"٣٠"],[60,"ساعة"]],SET.screenDuaEvery))}
  ${fld("مدة الظهور (ثانية)",selEl("sdDur",[[5,"٥"],[12,"١٢"],[20,"٢٠"],[30,"٣٠"]],SET.screenDuaDuration))}
  ${fld("ساعات الهدوء",sw("sdQuiet",SET.quietHours))}
  ${fld("من",`<input type="time" id="sdQuietStart" value="${SET.quietStart}">`)}
  ${fld("إلى",`<input type="time" id="sdQuietEnd" value="${SET.quietEnd}">`)}
  ${fld("إيقاف مؤقت وقت الصلاة",sw("sdPause",SET.pausePrayer))}
  ${fld("التصنيف المختار",selEl("sdCat",cats,SET.screenDuaCat))}
  <button class="btn wide" id="sdShowNow">اعرض الآن</button>
  <p class="muted small-note">في نسخة الويب تظهر أثناء فتح التطبيق؛ الظهور فوق التطبيقات الأخرى يحتاج نسخة أصلية.</p></div>`;
 wireSwitch("sdOn","screenDua",armScreenDua);wireSwitch("sdQuiet","quietHours");wireSwitch("sdPause","pausePrayer");
 wireSel("sdEvery","screenDuaEvery",true,armScreenDua);wireSel("sdDur","screenDuaDuration",true);
 wireSel("sdCat","screenDuaCat");
 $("#sdQuietStart").onchange=e=>{SET.quietStart=e.target.value;saveSet()};
 $("#sdQuietEnd").onchange=e=>{SET.quietEnd=e.target.value;saveSet()};
 $("#sdShowNow").onclick=()=>showScreenDua(true);}
function renderAdhkarSet(){
 $("#adhkarsetBody").innerHTML=`<div class="card list-card">
  ${fld("تذكير أذكار الصباح",sw("asMorning",SET.adhkarMorningRem))}
  ${fld("تذكير أذكار المساء",sw("asEvening",SET.adhkarEveningRem))}
  ${fld("طريقة العرض",selEl("asDisplay",[["list","قائمة"],["one","واحد تلو الآخر"]],SET.adhkarDisplay))}
  ${fld("حجم الخط",`<span><bdi id="asFontVal">${digits(SET.adhkarFont)}</bdi>
    <input type="range" id="asFont" min="13" max="24" value="${SET.adhkarFont}"></span>`)}
  ${fld("اهتزاز عند الإتمام",sw("asVibrate",SET.adhkarVibrate))}
  ${fld("لغة الأذكار",selEl("asLang",[["ar","العربية"],["en","English"]],SET.adhkarLang))}
  <h3 class="set-title">إدارة التصنيفات</h3><div id="adhkarCatToggles2"></div></div>`;
 wireSwitch("asMorning","adhkarMorningRem",armAdhkarReminders);
 wireSwitch("asEvening","adhkarEveningRem",armAdhkarReminders);
 wireSwitch("asVibrate","adhkarVibrate");
 wireSel("asDisplay","adhkarDisplay",false,()=>{if(!$("#adhkarDetail").hidden)renderAdhkarDetail()});
 wireSel("asLang","adhkarLang",false,renderAdhkar);
 $("#asFont").oninput=e=>{SET.adhkarFont=+e.target.value;saveSet();
  $("#asFontVal").textContent=digits(SET.adhkarFont);applyAdhkarFont()};
 const cats=window.__LAQ_ADHKAR__||[];
 $("#adhkarCatToggles2").innerHTML=cats.map(c=>
  `<label class="field"><span>${lang==="ar"?c.ar:c.en}</span>
   <button class="switch${SET.hiddenAdhkar.includes(c.id)?"":" on"}" data-cat="${c.id}" role="switch"><i></i></button></label>`).join("");
 $$("#adhkarCatToggles2 .switch").forEach(b=>b.onclick=()=>{const id=b.dataset.cat;
  SET.hiddenAdhkar=SET.hiddenAdhkar.includes(id)?SET.hiddenAdhkar.filter(x=>x!==id):[...SET.hiddenAdhkar,id];
  saveSet();renderAdhkarSet();renderAdhkar()});}
function applyAdhkarFont(){const el=$("#adhkarList");if(el)el.style.fontSize=(SET.adhkarFont||16)+"px"}
function renderCalc(){
 const tzOff=-new Date().getTimezoneOffset()/60;
 $("#calcBody").innerHTML=`<div class="card list-card">
  ${fld("الموقع التلقائي",sw("calcAuto",SET.autoLocation))}
  ${fld("المدينة",`<bdi>${locLabel()}</bdi>`)}
  ${fld("طريقة الحساب",selEl("calcMethod",[[5,"الهيئة المصرية العامة للمساحة"],[3,"رابطة العالم الإسلامي"],[2,"أمريكا الشمالية ISNA"],[4,"أم القرى — مكة"],[1,"كراتشي"],[13,"الشؤون الدينية التركية"]],SET.method))}
  ${fld("مذهب العصر",selEl("calcMadhab",[[0,"الجمهور (الشافعي)"],[1,"الحنفي"]],SET.madhab))}
  ${fld("خطوط العرض العالية",selEl("calcHighLat",[["angle","حسب الزاوية"],["middle","منتصف الليل"],["seventh","سُبع الليل"]],SET.highLat))}
  ${fld("المنطقة الزمنية",`<bdi>UTC${tzOff>=0?"+":""}${String(tzOff).padStart(2,"0")}:00 · ${Intl.DateTimeFormat().resolvedOptions().timeZone}</bdi>`)}
  <h3 class="set-title">تعديل الدقائق لكل صلاة</h3>
  ${PRAYERS.map(([k,ar])=>fld(ar+` · <bdi>${timings?fmtTime(timings[k]):""}</bdi>`,
   `<input type="number" min="-30" max="30" data-offset="${k}" value="${(SET.offsets&&SET.offsets[k])||0}" style="width:80px">`)).join("")}
  <h3 class="set-title">زوايا مخصصة</h3>
  ${fld("زاوية الفجر",`<input type="number" step="0.5" min="10" max="25" id="calcFajrAngle" value="${SET.fajrAngle}" style="width:80px">`)}
  ${fld("زاوية العشاء",`<input type="number" step="0.5" min="10" max="25" id="calcIshaAngle" value="${SET.ishaAngle}" style="width:80px">`)}
  ${fld("عشاء ثابت بعد المغرب",sw("calcFixedIsha",SET.fixedIsha))}
  ${fld("دقائق العشاء الثابت",`<input type="number" min="60" max="180" id="calcFixedMins" value="${SET.fixedIshaMins}" style="width:80px">`)}
  <p class="muted small-note">الزوايا المخصصة والعشاء الثابت تُطبق على الحساب الأوفلاين المحلي؛ تعديل الدقائق يطبق فورًا بعد إعادة جلب المواقيت.</p></div>`;
 wireSwitch("calcAuto","autoLocation",()=>{if(SET.autoLocation)checkMove()});
 wireSwitch("calcFixedIsha","fixedIsha");
 wireSel("calcMethod","method",true,()=>{store.set("timings",null);fetchTimings()});
 wireSel("calcMadhab","madhab",true,()=>{store.set("timings",null);fetchTimings()});
 wireSel("calcHighLat","highLat");
 $$("#calcBody [data-offset]").forEach(i=>i.onchange=()=>{SET.offsets=SET.offsets||{};
  SET.offsets[i.dataset.offset]=+i.value||0;saveSet();store.set("timings",null);fetchTimings()});
 $("#calcFajrAngle").onchange=e=>{SET.fajrAngle=+e.target.value;saveSet()};
 $("#calcIshaAngle").onchange=e=>{SET.ishaAngle=+e.target.value;saveSet()};
 $("#calcFixedMins").onchange=e=>{SET.fixedIshaMins=+e.target.value;saveSet()};}
$("#openHijri").onclick=()=>{showTab("hijri");renderHijri()};
$("#openScreenDua").onclick=()=>{showTab("screendua");renderScreenDua()};
$("#openAdhkarSet").onclick=()=>{showTab("adhkarset");renderAdhkarSet()};
$("#openCalc").onclick=()=>{showTab("calc");renderCalc()};

/* ===== adhan page + location-move check + backup (were referenced but undefined) ===== */
function renderAdhanPage(){
 $("#muezzinSel2").value=SET.muezzin;$("#extraSound").value=SET.extraSound;
 $("#muezzinName").textContent=SET.muezzin==="fajr-malmo"?"أذان فجر — بسيم عظمي (مالمو)":"أذان كامل";
 $("#adhanPageToggles").innerHTML=PRAYERS.filter(([k])=>k!=="Sunrise").map(([k,ar])=>
  `<label class="field"><span>${lang==="ar"?ar:k} · <bdi>${timings?fmtTime(timings[k]):""}</bdi></span>
   <button class="switch${SET.adhan[k]?" on":""}" data-prayer="${k}" role="switch" aria-label="${ar}"><i></i></button></label>`).join("");
 $$("#adhanPageToggles .switch").forEach(b=>b.onclick=()=>{SET.adhan[b.dataset.prayer]=!SET.adhan[b.dataset.prayer];
  saveSet();renderAdhanPage();renderSettings();scheduleAlerts()});
 $("#sunriseCard").innerHTML=
  `<label class="field"><span>${lang==="ar"?"إشعار الشروق":"Sunrise alert"} · <bdi>${timings?fmtTime(timings.Sunrise):""}</bdi></span>
   <button class="switch${SET.sunriseNotif?" on":""}" id="sunriseToggle" role="switch"><i></i></button></label>`;
 $("#sunriseToggle").onclick=()=>{SET.sunriseNotif=!SET.sunriseNotif;saveSet();renderAdhanPage();scheduleAlerts()};
 const ex=SET.extraReminders||[];
 $("#extraList").innerHTML=ex.length?ex.map((r,i)=>{const ar=(PRAYERS.find(p=>p[0]===r.prayer)||[])[1]||r.prayer;
  return`<label class="field"><span>${ar} · ${digits(r.mins)} ${lang==="ar"?"دقيقة":"min"} ${r.when==="after"?(lang==="ar"?"بعدها":"after"):(lang==="ar"?"قبلها":"before")}</span>
   <button class="btn ghost" data-del-extra="${i}">${lang==="ar"?"حذف":"Delete"}</button></label>`}).join("")
  :`<p class="muted">${lang==="ar"?"لا تذكيرات إضافية":"No extra reminders"}</p>`;
 $$("#extraList [data-del-extra]").forEach(b=>b.onclick=()=>{SET.extraReminders.splice(+b.dataset.delExtra,1);
  saveSet();renderAdhanPage();scheduleAlerts()});}
function checkMove(){if(!navigator.geolocation)return;
 navigator.geolocation.getCurrentPosition(p=>{
  const c=coords(),r=Math.PI/180;
  const dLat=(p.coords.latitude-c.lat)*r,dLon=(p.coords.longitude-c.lon)*r;
  const h=Math.sin(dLat/2)**2+Math.cos(c.lat*r)*Math.cos(p.coords.latitude*r)*Math.sin(dLon/2)**2;
  const km=12742*Math.asin(Math.sqrt(h));
  if(km>=30&&confirm(lang==="ar"?"يبدو أنك ابتعدت عن مدينتك الحالية. تحديث الموقع؟":"You seem far from your current city. Update location?")){
   loc={lat:p.coords.latitude,lon:p.coords.longitude,label:lang==="ar"?"موقعي الحالي":"My location"};
   store.set("loc",loc);fetchTimings()}},()=>{})}
window.laqBackup=function(){const data={};
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
  if(k&&k.startsWith("laq2."))data[k]=localStorage.getItem(k)}
 const blob=new Blob([JSON.stringify({app:"laylat-al-qadr",version:APP_VERSION,data},null,1)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="laylat-al-qadr-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
window.laqRestore=function(file){if(!file)return;
 file.text().then(txt=>{try{const j=JSON.parse(txt),data=j.data||j;
  Object.keys(data).forEach(k=>{if(k.startsWith("laq2."))localStorage.setItem(k,data[k])});
  location.reload()}catch(e){alert(lang==="ar"?"ملف النسخة الاحتياطية غير صالح":"Invalid backup file")}})};
let sleepTimer=null;
window.laqSleepTimer=function(mins){clearTimeout(sleepTimer);
 if(mins>0)sleepTimer=setTimeout(()=>{const p=$("#player");if(p)p.pause();stopAdhan()},mins*60000)};

/* ===== init (was missing: app never rendered or registered the SW on load) ===== */
[["applyLang",applyLang],["applyTheme",applyTheme],["calendar",renderCalendar],
 ["timings",fetchTimings],["screenDua",armScreenDua],["adhkarReminders",armAdhkarReminders]
].forEach(([label,fn])=>safe("init:"+label,fn));
if("serviceWorker" in navigator&&navigator.serviceWorker.register)
 navigator.serviceWorker.register("sw.js?v="+APP_VERSION,{updateViaCache:"none"}).catch(()=>{});
const adhanParam=new URLSearchParams(location.search).get("adhan");
if(adhanParam&&["Fajr","Dhuhr","Asr","Maghrib","Isha"].includes(adhanParam))playAdhan(adhanParam);
if(SET.detectMove&&navigator.permissions&&navigator.permissions.query)
 navigator.permissions.query({name:"geolocation"}).then(s=>{if(s.state==="granted")checkMove()}).catch(()=>{});

/* ===== quran tab: listen / downloads / ayah search / hero buttons (were unwired) ===== */
let listenReciter=store.get("reciter","minshawi");
function favReciterIds(){return store.get("favReciters",[])}
function renderListen(){
 const favs=favReciterIds();
 $("#favReciters").innerHTML=favs.length?favs.map(id=>{const r=RECITERS.find(x=>x[0]===id);if(!r)return"";
  return`<button class="chip${id===listenReciter?" active":""}" data-rec="${id}">${r[1]}</button>`}).join("")
  :`<p class="muted">${lang==="ar"?"لا مفضلة بعد — اضغط القلب على أي قارئ":"No favorites yet"}</p>`;
 $$("#favReciters [data-rec]").forEach(b=>b.onclick=()=>selectReciter(b.dataset.rec));
 $("#reciterList").innerHTML=RECITERS.map(r=>
  `<div class="set-row static"><button class="set-text rec-pick" data-rec="${r[0]}"><h4>${r[1]}</h4></button>
   <button class="fav-btn${favs.includes(r[0])?" on":""}" data-fav="${r[0]}" aria-label="favorite">${phIcon("heart")}</button></div>`).join("");
 $$("#reciterList .rec-pick").forEach(b=>b.onclick=()=>selectReciter(b.dataset.rec));
 $$("#reciterList [data-fav]").forEach(b=>b.onclick=()=>{let f=favReciterIds();
  f=f.includes(b.dataset.fav)?f.filter(x=>x!==b.dataset.fav):[...f,b.dataset.fav];
  store.set("favReciters",f);renderListen()});
 renderListenSurahs();}
function selectReciter(id){listenReciter=id;store.set("reciter",id);
 const sel=$("#reciterSel");if(sel)sel.value=id;renderListen();renderListenCard();
 $("#listenSurahs").scrollIntoView({block:"start"})}
function renderListenSurahs(){const r=RECITERS.find(x=>x[0]===listenReciter)||RECITERS[0];
 $("#listenSurahs").hidden=false;
 $("#listenSurahsTitle").textContent=(lang==="ar"?"سور بصوت ":"Surahs by ")+r[1];
 $("#listenSurahList").innerHTML=SURAHS.map(s=>
  `<button class="set-row" data-n="${s.n}"><span class="set-text"><h4>${digits(s.n)} · ${surahName(s)}</h4>
   <p>${digits(s.ayahs)} ${t("ayahs")}</p></span>${phIcon("play-circle","duotone","chev")}</button>`).join("");
 $$("#listenSurahList .set-row").forEach(b=>b.onclick=()=>playSurah(+b.dataset.n,listenReciter));}
const TEXT_CACHE="laq-text";
async function cachedTextCount(){if(typeof caches==="undefined")return 0;
 try{const cache=await caches.open(TEXT_CACHE);let n=0;
  for(let i=1;i<=114;i++)if(await cache.match("data/text/"+i+".js"))n++;
  return n}catch(e){return 0}}
async function renderDownloads(){const done=await cachedTextCount();
 const all=done===114;
 $("#downloadsSummary").textContent=all
  ?(lang==="ar"?"نص المصحف محمّل أوفلاين (١١٤ سورة)":"Mushaf text downloaded offline (114 surahs)")
  :done?(lang==="ar"?"محمّل جزئيًا: ":"Partially downloaded: ")+digits(done)+" / "+digits(114)
  :(lang==="ar"?"نص المصحف غير محمّل بعد":"Mushaf text not downloaded yet");
 let rows="";
 if(typeof caches!=="undefined"){try{const cache=await caches.open(TEXT_CACHE);
  for(const s of SURAHS){const hit=await cache.match("data/text/"+s.n+".js");
   rows+=`<div class="set-row static"><span class="set-text"><h4>${digits(s.n)} · ${surahName(s)}</h4></span>
    <small>${hit?(lang==="ar"?"محمّلة":"downloaded"):"—"}</small></div>`}}catch(e){}}
 $("#downloadList").innerHTML=rows||
  `<p class="muted center">${digits(114)} ${t("surahsWord")}</p>`}
$$("#quranSeg button").forEach(b=>b.onclick=()=>{
 $$("#quranSeg button").forEach(x=>x.classList.toggle("active",x===b));
 $("#quranRead").hidden=b.dataset.v!=="read";
 $("#quranListen").hidden=b.dataset.v!=="listen";
 $("#quranDownloads").hidden=b.dataset.v!=="downloads";
 if(b.dataset.v==="listen")renderListen();
 if(b.dataset.v==="downloads")renderDownloads();});
$("#downloadText").onclick=async()=>{const btn=$("#downloadText");btn.disabled=true;
 let ok=0;
 try{const cache=typeof caches!=="undefined"?await caches.open(TEXT_CACHE):null;
  /* Honest offline count: a surah counts only when it is actually stored
     in Cache Storage. Without the Cache API nothing is downloaded, so
     never set the downloaded flag from loadScript success alone. */
  if(cache)for(let n=1;n<=114;n++){try{
    const url="data/text/"+n+".js";
    if(await cache.match(url)){ok++}
    else{const r=await fetch(url);if(!r.ok)throw new Error(r.status);
     await cache.put(url,r.clone());
     if(await cache.match(url))ok++;
     if(!window.__LAQ_TX||!window.__LAQ_TX[n])await loadScript(url)}}catch(e){}
   if(n%10===0||n===114)$("#downloadsSummary").textContent=
    (lang==="ar"?"جارٍ التحميل… ":"Downloading… ")+digits(n)+" / "+digits(114)}
 }catch(e){}
 ok=await cachedTextCount();
 store.set("textDownloaded",ok===114);btn.disabled=false;renderDownloads()};
$("#clearDownloads").onclick=async()=>{store.set("textDownloaded",false);
 try{if(typeof caches!=="undefined"){await caches.delete("laq-audio");
  await caches.delete(TEXT_CACHE)}}catch(e){}
 renderDownloads()};
$("#khatmaCard").onclick=()=>openTool("khatma");
$("#qShare").onclick=()=>{const txt=lang==="ar"?"تطبيق ليلة القدر — الصلاة والقرآن والأدعية والأذكار":"Laylat al-Qadr app";
 if(navigator.share)navigator.share({text:txt,url:location.href});
 else if(navigator.clipboard)navigator.clipboard.writeText(txt+" "+location.href)};
$("#qBookmarks").onclick=()=>{showTab("settings");
 $$(".set-panel").forEach(p=>p.hidden=p.id!=="panel-mushaf");renderSettings();renderBookmarks()};
$("#qSettings").onclick=()=>{showTab("mushaf");renderMushaf()};
$("#miniPlay").onclick=()=>{const p=$("#player");
 if(p.src&&!p.paused){p.pause();renderListenCard();return}
 if(p.src){p.play().catch(()=>{});renderListenCard();return}
 playSurah(listenState?listenState.n:1,listenState?listenState.reciter:listenReciter)};
$("#listenContinue").onclick=()=>playSurah(listenState?listenState.n:1,
 listenState?listenState.reciter:listenReciter);
$("#player").addEventListener("timeupdate",()=>{const p=$("#player");
 if(listenState&&p.duration){listenState.time=p.currentTime;listenState.duration=p.duration;
  store.set("listen",listenState);renderListenCard()}});
$("#player").addEventListener("pause",renderListenCard);
$("#player").addEventListener("play",renderListenCard);
/* ayah text search across the whole mushaf (loads text files once, SW caches them) */
let ayahSearchTimer=null,ayahHits=[],ayahShown=30;
function renderAyahHits(){const box=$("#ayahResults");
 if(!ayahHits.length){box.innerHTML=
   `<p class="muted center">${lang==="ar"?"لا نتائج في نص الآيات":"No ayah results"}</p>`;return}
 const shown=ayahHits.slice(0,ayahShown);
 box.innerHTML=`<h3 class="section-title">${t("searchResults")} · ${digits(ayahHits.length)}</h3>
  <div class="card list-card">${shown.map(([n,a,v])=>
   `<button class="set-row" data-n="${n}" data-a="${a}"><span class="set-text">
    <h4>${surahName(n)} · ${digits(a)}</h4><p>${readerAyahText(n,a,v).slice(0,110)}</p></span></button>`).join("")}</div>`+
  (ayahHits.length>ayahShown
   ?`<button class="btn ghost wide" id="ayahMore">${lang==="ar"?"المزيد":"Show more"} (${digits(ayahHits.length-ayahShown)})</button>`:"");
 $$("#ayahResults .set-row").forEach(b=>b.onclick=()=>openSurah(+b.dataset.n,+b.dataset.a));
 const more=$("#ayahMore");if(more)more.onclick=()=>{ayahShown+=30;renderAyahHits()}}
$("#qSearch").addEventListener("input",e=>{clearTimeout(ayahSearchTimer);
 const raw=e.target.value||"",q=norm(raw);const box=$("#ayahResults");
 if(q.length<3){box.innerHTML="";ayahHits=[];return}
 ayahSearchTimer=setTimeout(async()=>{
  const missing=[];for(let n=1;n<=114;n++)
   if(!window.__LAQ_TX||!window.__LAQ_TX[n])missing.push(n);
  if(missing.length)box.innerHTML=
   `<p class="muted center" role="status">${lang==="ar"?"جارٍ تحميل نص المصحف للبحث…":"Loading mushaf text for search…"} ${digits(114-missing.length)} / ${digits(114)}</p>`;
  let loaded=114-missing.length;
  for(const n of missing){
   if(norm($("#qSearch").value||"")!==q)return;
   try{await loadScript(`data/text/${n}.js`)}catch(err){}
   loaded++;if(loaded%20===0)box.innerHTML=
    `<p class="muted center" role="status">${lang==="ar"?"جارٍ تحميل نص المصحف للبحث…":"Loading mushaf text for search…"} ${digits(loaded)} / ${digits(114)}</p>`}
  if(norm($("#qSearch").value||"")!==q)return;
  ayahHits=[];ayahShown=30;
  /* Match against the displayed ayah text: the basmala embedded in ayah 1
     of 111 surahs is a header, not part of the ayah, so searching الرحمن
     must not return 111 header hits (159 -> 48 real hits; Fatiha 1:1 is
     a real ayah and still matches). */
  for(let n=1;n<=114;n++){const verses=(window.__LAQ_TX||{})[n]||[];
   verses.forEach((v,i)=>{if(ayahMatches(readerAyahText(n,i+1,v),raw))ayahHits.push([n,i+1,v])})}
  renderAyahHits();
 },450)});
safe("init:listen",renderListen);safe("init:downloads",renderDownloads);
