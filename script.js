/* QAOO website configuration
 * Before accepting enquiries, set CONTACT_EMAIL to an inbox you control
 * or connect a form provider. The form does not send data to a server.
 */
const CONTACT_EMAIL = "replace-with-your-email@example.com";

const translations = {
  en: {
    navServices:"Services",navWork:"Our work",navProcess:"Process",navPricing:"Pricing",navContact:"Start a project",
    eyebrow:"A practical website studio for growing businesses",heroTitle:"Your next website should work as hard as you do.",
    heroLead:"QAOO designs, refreshes and prepares professional websites that help small businesses look credible and make it easier for customers to get in touch.",
    heroCta:"Tell us about your project",heroSecondary:"Explore sample websites",heroNote:"Mobile-first · Clear pricing · Built around your business",artCaption:"A sample visual concept — not a client project",
    trustLabel:"A better online presence for",servicesEyebrow:"What we do",servicesTitle:"Everything you need to get your business online.",
    servicesLead:"From a first website to a thoughtful redesign, we focus on the essentials that make a business easy to understand and contact.",
    service1Title:"New business websites",service1Text:"A polished, responsive website that introduces your business, explains your services and guides visitors to take the next step.",
    service2Title:"Website redesign",service2Text:"Give an outdated website a clearer structure, a more modern look and a smoother experience on phones and computers.",
    service3Title:"Launch & care",service3Text:"Help with domain and hosting setup, content updates and practical handover notes so you know how your website works.",
    serviceLink:"Discuss this service ↗",workEyebrow:"Selected directions",workTitle:"A look at what your website could become.",
    workLead:"These are demonstration concepts created to show possible styles. They are not presented as completed client work.",
    workCafe:"Hospitality · Sample concept",workStudio:"Creative services · Sample concept",workDental:"Healthcare · Sample concept",
    sampleNote:"All names and visuals in this section are fictional portfolio concepts for demonstration.",
    processEyebrow:"Simple from day one",processTitle:"A clear process. No unnecessary complexity.",
    processLead:"You stay informed at every step, from the first conversation to the final handover.",
    step1Title:"Understand",step1Text:"We learn about your business, customers, goals and the pages you need.",
    step2Title:"Plan & design",step2Text:"We shape the structure and visual direction, then share a clear preview.",
    step3Title:"Build & review",step3Text:"We prepare the website for mobile and desktop and refine it with your feedback.",
    step4Title:"Launch & hand over",step4Text:"After your approval, we help publish the site and explain the next steps.",
    pricingEyebrow:"Straightforward packages",pricingTitle:"A useful starting point for every stage.",
    pricingLead:"Final quotes depend on the pages, content, features and launch requirements. Domain and hosting fees are separate.",
    planStarter:"STARTER",starterName:"Essential presence",from:" / from",starterDesc:"For a small business that needs a clear, professional first website.",
    starter1:"Up to 3 core sections/pages",starter2:"Mobile-friendly layout",starter3:"Contact details and call to action",starter4:"Basic handover guidance",
    planGrowth:"GROWTH",growthName:"Business website",growthDesc:"For businesses ready to explain their offer and build trust online.",
    growth1:"Up to 5 pages",growth2:"Custom visual direction",growth3:"Contact form setup guidance",growth4:"Basic on-page SEO structure",growth5:"Launch support",
    planPlus:"PLUS",plusName:"Expanded experience",plusDesc:"For businesses that need more pages, content and tailored features.",
    plus1:"Up to 8 pages",plus2:"More tailored page layouts",plus3:"Extra content sections",plus4:"Analytics setup guidance",plus5:"Priority launch support",
    popular:"MOST REQUESTED",choosePlan:"Request this package",
    pricingNote:"Indicative starting prices. A written scope and final quote are agreed before any work begins. Third-party services are not included.",
    contactEyebrow:"Let's make it clear",contactTitle:"Tell us what your business needs next.",
    contactLead:"Share a few details about your project. We'll use them to understand the scope and prepare a useful next step.",
    contactPoint1:"No pressure to commit",contactPoint2:"Clear scope before work begins",contactPoint3:"Designed for small businesses",
    formTitle:"Start a conversation",formSub:"Usually takes less than 2 minutes",formName:"Your name",formEmail:"Email address",
    formBusiness:"Business type",businessChoose:"Choose one",formMessage:"What would you like to build?",
    formSubmit:"Prepare project enquiry",formPrivacy:"Your details are used only to respond to this enquiry. Connect a real email or form service before accepting live enquiries.",
    namePlaceholder:"Jane Smith",emailPlaceholder:"jane@company.com",messagePlaceholder:"A few details about your website...",
    footerLine:"Thoughtful websites for businesses ready to move forward.",backTop:"Back to top ↑",rights:"All rights reserved.",
    footerNote:"Independent website studio · Global enquiries welcome",
    missingEmail:"The contact form is in demo mode. Add your real email to CONTACT_EMAIL in script.js before publishing.",
    mailOpened:"Your email app should open with the project details. Review the message and send it from your email app."
  },
  ar: {
    navServices:"الخدمات",navWork:"أعمالنا",navProcess:"الخطوات",navPricing:"الأسعار",navContact:"ابدأ مشروعاً",
    eyebrow:"استوديو مواقع عملي للشركات النامية",heroTitle:"يجب أن يعمل موقعك القادم بجدّ مثلك.",
    heroLead:"تصمم QAOO مواقع احترافية وتحدّثها وتجهزها، لتساعد الشركات الصغيرة على الظهور بثقة وتسهل على العملاء التواصل معها.",
    heroCta:"أخبرنا عن مشروعك",heroSecondary:"شاهد نماذج المواقع",heroNote:"مصمم للهاتف أولاً · أسعار واضحة · يناسب نشاطك",artCaption:"تصميم تجريبي — ليس مشروع عميل",
    trustLabel:"حضور رقمي أفضل لـ",servicesEyebrow:"ماذا نقدم",servicesTitle:"كل ما تحتاجه لإطلاق نشاطك على الإنترنت.",
    servicesLead:"من الموقع الأول إلى إعادة التصميم، نركز على الأساسيات التي تجعل نشاطك واضحاً وسهل التواصل.",
    service1Title:"مواقع للشركات الجديدة",service1Text:"موقع أنيق ومتجاوب يعرّف بنشاطك ويشرح خدماتك ويوجه الزائر إلى الخطوة التالية.",
    service2Title:"إعادة تصميم المواقع",service2Text:"تحديث الموقع القديم بهيكل أوضح ومظهر عصري وتجربة أسهل على الهاتف والكمبيوتر.",
    service3Title:"الإطلاق والمتابعة",service3Text:"المساعدة في إعداد النطاق والاستضافة وتحديث المحتوى وتسليم إرشادات عملية لإدارة الموقع.",
    serviceLink:"ناقشنا هذه الخدمة ↗",workEyebrow:"أفكار مختارة",workTitle:"تعرّف على ما يمكن أن يصبح عليه موقعك.",
    workLead:"هذه نماذج تجريبية لعرض اتجاهات التصميم الممكنة، وليست أعمالاً منفذة لعملاء.",
    workCafe:"ضيافة ومقاهٍ · نموذج تجريبي",workStudio:"خدمات إبداعية · نموذج تجريبي",workDental:"رعاية صحية · نموذج تجريبي",
    sampleNote:"جميع الأسماء والتصاميم هنا خيالية ومخصصة للعرض فقط.",
    processEyebrow:"خطوات بسيطة من البداية",processTitle:"طريقة عمل واضحة دون تعقيد.",
    processLead:"ستبقى على اطلاع في كل خطوة، من أول محادثة حتى تسليم الموقع.",
    step1Title:"الفهم",step1Text:"نتعرف على نشاطك وعملائك وأهدافك والصفحات التي تحتاجها.",
    step2Title:"التخطيط والتصميم",step2Text:"نحدد هيكل الموقع واتجاه التصميم ثم نرسل لك معاينة واضحة.",
    step3Title:"التنفيذ والمراجعة",step3Text:"نجهز الموقع للهاتف والكمبيوتر ونحسنه بناءً على ملاحظاتك.",
    step4Title:"الإطلاق والتسليم",step4Text:"بعد موافقتك نساعد في نشر الموقع ونشرح الخطوات التالية.",
    pricingEyebrow:"باقات واضحة",pricingTitle:"نقطة بداية مناسبة لكل مرحلة.",
    pricingLead:"يعتمد السعر النهائي على الصفحات والمحتوى والميزات ومتطلبات الإطلاق. النطاق والاستضافة بتكلفة منفصلة.",
    planStarter:"الأساسية",starterName:"حضور أساسي",from:" / يبدأ من",starterDesc:"للشركة الصغيرة التي تحتاج إلى موقع أول واضح واحترافي.",
    starter1:"حتى 3 أقسام أو صفحات",starter2:"تصميم مناسب للهاتف",starter3:"بيانات التواصل ودعوة لاتخاذ إجراء",starter4:"إرشادات التسليم الأساسية",
    planGrowth:"النمو",growthName:"موقع أعمال",growthDesc:"للشركات التي تريد شرح خدماتها وبناء الثقة عبر الإنترنت.",
    growth1:"حتى 5 صفحات",growth2:"اتجاه بصري مخصص",growth3:"إرشادات إعداد نموذج التواصل",growth4:"هيكل أساسي لتحسين محركات البحث",growth5:"دعم الإطلاق",
    planPlus:"الموسعة",plusName:"تجربة موسعة",plusDesc:"للشركات التي تحتاج صفحات ومحتوى وميزات مخصصة أكثر.",
    plus1:"حتى 8 صفحات",plus2:"تصميمات صفحات أكثر تخصيصاً",plus3:"أقسام محتوى إضافية",plus4:"إرشادات إعداد التحليلات",plus5:"أولوية في دعم الإطلاق",
    popular:"الأكثر طلباً",choosePlan:"اطلب هذه الباقة",
    pricingNote:"أسعار بداية إرشادية. يتم الاتفاق كتابياً على نطاق العمل والسعر النهائي قبل البدء. الخدمات الخارجية غير مشمولة.",
    contactEyebrow:"لنوضح الفكرة",contactTitle:"أخبرنا بما يحتاجه نشاطك في المرحلة القادمة.",
    contactLead:"شاركنا بعض التفاصيل عن مشروعك لنفهم المطلوب ونقترح الخطوة المناسبة.",
    contactPoint1:"لا يوجد التزام مسبق",contactPoint2:"نطاق واضح قبل بدء العمل",contactPoint3:"مصمم للشركات الصغيرة",
    formTitle:"ابدأ المحادثة",formSub:"يستغرق أقل من دقيقتين عادة",formName:"اسمك",formEmail:"البريد الإلكتروني",
    formBusiness:"نوع النشاط",businessChoose:"اختر نوعاً",formMessage:"ما الذي تريد إنشاءه؟",
    formSubmit:"تجهيز طلب المشروع",formPrivacy:"تستخدم بياناتك للرد على هذا الطلب فقط. اربط بريداً حقيقياً أو خدمة نماذج قبل استقبال طلبات فعلية.",
    namePlaceholder:"الاسم الكامل",emailPlaceholder:"name@company.com",messagePlaceholder:"اكتب بعض التفاصيل عن موقعك...",
    footerLine:"مواقع مدروسة للشركات المستعدة للتقدم.",backTop:"العودة للأعلى ↑",rights:"جميع الحقوق محفوظة.",
    footerNote:"استوديو مواقع مستقل · نرحب بطلبات المشاريع من العالم",
    missingEmail:"نموذج التواصل تجريبي حالياً. أضف بريدك الحقيقي إلى CONTACT_EMAIL في ملف script.js قبل النشر.",
    mailOpened:"يفترض أن يفتح تطبيق البريد برسالة تحتوي على تفاصيل المشروع. راجعها ثم أرسلها."
  },
  am: {
    navServices:"አገልግሎቶች",navWork:"ስራዎቻችን",navProcess:"ሂደት",navPricing:"ዋጋ",navContact:"ፕሮጀክት ጀምር",
    eyebrow:"ለሚያድጉ ንግዶች የድረ-ገጽ ስቱዲዮ",heroTitle:"ቀጣዩ ድረ-ገጽዎ እንደ እርስዎ በትጋት መስራት አለበት።",
    heroLead:"QAOO አነስተኛ ንግዶች በታማኝነት እንዲታዩና ደንበኞች በቀላሉ እንዲገናኙ የሚረዱ ዘመናዊ ድረ-ገጾችን ይነድፋል እና ያዘጋጃል።",
    heroCta:"ስለ ፕሮጀክትዎ ይንገሩን",heroSecondary:"የናሙና ድረ-ገጾችን ይመልከቱ",heroNote:"ለሞባይል ቅድሚያ · ግልጽ ዋጋ · ለንግድዎ የተዘጋጀ",artCaption:"የሙከራ ንድፍ — የደንበኛ ፕሮጀክት አይደለም",
    trustLabel:"የተሻለ የመስመር ላይ ተገኝነት ለ",servicesEyebrow:"የምናደርገው",servicesTitle:"ንግድዎን በመስመር ላይ ለማቅረብ የሚያስፈልግዎት ሁሉ።",
    servicesLead:"ከመጀመሪያ ድረ-ገጽ እስከ አዲስ ዲዛይን፣ ንግድዎን ግልጽና ለመገናኘት ቀላል በሚያደርጉ ነገሮች ላይ እንተኩራለን።",
    service1Title:"አዲስ የንግድ ድረ-ገጾች",service1Text:"ንግድዎን የሚያስተዋውቅ፣ አገልግሎቶችዎን የሚያብራራ እና ጎብኚዎችን ወደ ቀጣዩ እርምጃ የሚመራ ዘመናዊ ድረ-ገጽ።",
    service2Title:"የድረ-ገጽ እድሳት",service2Text:"የቆየ ድረ-ገጽን በግልጽ መዋቅር፣ ዘመናዊ ገጽታ እና በስልክና በኮምፒውተር ቀላል አጠቃቀም ማዘመን።",
    service3Title:"ማስጀመርና እንክብካቤ",service3Text:"የዶሜንና ሆስቲንግ ማዋቀር፣ የይዘት ማዘመን እና የድረ-ገጹን አጠቃቀም የሚያብራራ መመሪያ።",
    serviceLink:"ስለዚህ አገልግሎት ይወያዩ ↗",workEyebrow:"የተመረጡ ሀሳቦች",workTitle:"ድረ-ገጽዎ ምን ሊመስል እንደሚችል ይመልከቱ።",
    workLead:"እነዚህ የዲዛይን ሀሳቦችን ለማሳየት የተዘጋጁ ናሙናዎች ናቸው። የተጠናቀቁ የደንበኛ ስራዎች አይደሉም።",
    workCafe:"ሆቴልና ካፌ · የናሙና ሀሳብ",workStudio:"የፈጠራ አገልግሎት · የናሙና ሀሳብ",workDental:"ጤና · የናሙና ሀሳብ",
    sampleNote:"በዚህ ክፍል ያሉ ስሞችና ምስሎች ለማሳያ ብቻ የተፈጠሩ ናቸው።",
    processEyebrow:"ከመጀመሪያው ቀላል",processTitle:"ግልጽ ሂደት። አላስፈላጊ ውስብስብነት የለም።",
    processLead:"ከመጀመሪያው ውይይት እስከ መጨረሻ ርክክብ ድረስ በእያንዳንዱ ደረጃ ይረዳሉ።",
    step1Title:"መረዳት",step1Text:"ስለ ንግድዎ፣ ደንበኞችዎ፣ ግቦችዎና የሚያስፈልጉ ገጾች እንማራለን።",
    step2Title:"እቅድና ዲዛይን",step2Text:"የገጹን መዋቅርና የዲዛይን አቅጣጫ አዘጋጅተን ግልጽ ቅድመ እይታ እናጋራለን።",
    step3Title:"ግንባታና ግምገማ",step3Text:"ድረ-ገጹን ለሞባይልና ኮምፒውተር አዘጋጅተን በአስተያየትዎ እናሻሽላለን።",
    step4Title:"ማስጀመርና ርክክብ",step4Text:"ከፈቀዱ በኋላ ድረ-ገጹን ለማተም እንረዳለን እና ቀጣይ እርምጃዎችን እናብራራለን።",
    pricingEyebrow:"ቀላል ፓኬጆች",pricingTitle:"ለእያንዳንዱ ደረጃ ጥሩ መነሻ።",
    pricingLead:"የመጨረሻ ዋጋ በገጾች፣ ይዘት፣ ባህሪያትና የማስጀመር ፍላጎት ይወሰናል። ዶሜንና ሆስቲንግ በተለይ ይከፈላሉ።",
    planStarter:"መነሻ",starterName:"መሠረታዊ መታየት",from:" / ከ",starterDesc:"ግልጽና ሙያዊ የመጀመሪያ ድረ-ገጽ ለሚፈልግ አነስተኛ ንግድ።",
    starter1:"እስከ 3 ዋና ክፍሎች/ገጾች",starter2:"ለሞባይል የሚስማማ ንድፍ",starter3:"የመገናኛ መረጃና ጥሪ",starter4:"መሠረታዊ የርክክብ መመሪያ",
    planGrowth:"እድገት",growthName:"የንግድ ድረ-ገጽ",growthDesc:"አገልግሎታቸውን ለማብራራትና በመስመር ላይ እምነት ለመገንባት ለሚፈልጉ ንግዶች።",
    growth1:"እስከ 5 ገጾች",growth2:"ብጁ የዲዛይን አቅጣጫ",growth3:"የመገናኛ ቅጽ ማዋቀር መመሪያ",growth4:"መሠረታዊ የSEO መዋቅር",growth5:"የማስጀመር ድጋፍ",
    planPlus:"ፕላስ",plusName:"የተስፋፋ ልምድ",plusDesc:"ተጨማሪ ገጾች፣ ይዘትና ብጁ ባህሪያት ለሚፈልጉ ንግዶች።",
    plus1:"እስከ 8 ገጾች",plus2:"ብጁ የገጽ አቀማመጦች",plus3:"ተጨማሪ የይዘት ክፍሎች",plus4:"የትንታኔ ማዋቀር መመሪያ",plus5:"ቅድሚያ የማስጀመር ድጋፍ",
    popular:"በጣም የሚመረጥ",choosePlan:"ይህን ፓኬጅ ይጠይቁ",
    pricingNote:"የመነሻ ዋጋዎች ግምታዊ ናቸው። ስራ ከመጀመሩ በፊት የጽሁፍ የስራ ወሰንና የመጨረሻ ዋጋ ይስማማሉ። የሶስተኛ ወገን አገልግሎቶች አይካተቱም።",
    contactEyebrow:"እንግለጸው",contactTitle:"ንግድዎ ቀጥሎ ምን እንደሚፈልግ ይንገሩን።",
    contactLead:"ስለ ፕሮጀክትዎ ጥቂት ዝርዝሮችን ያጋሩ። የስራውን ወሰን እንድንረዳና ተገቢ ቀጣይ እርምጃ እንድናዘጋጅ ይረዳናል።",
    contactPoint1:"ለመጀመር ግዴታ የለም",contactPoint2:"ስራ ከመጀመሩ በፊት ግልጽ ወሰን",contactPoint3:"ለአነስተኛ ንግዶች የተዘጋጀ",
    formTitle:"ውይይት ይጀምሩ",formSub:"ብዙውን ጊዜ ከ2 ደቂቃ በታች",formName:"ስምዎ",formEmail:"የኢሜይል አድራሻ",
    formBusiness:"የንግድ አይነት",businessChoose:"አንዱን ይምረጡ",formMessage:"ምን መገንባት ይፈልጋሉ?",
    formSubmit:"የፕሮጀክት ጥያቄ አዘጋጅ",formPrivacy:"መረጃዎ ይህን ጥያቄ ለመመለስ ብቻ ይጠቀማል። እውነተኛ ጥያቄዎችን ከመቀበል በፊት ኢሜይል ወይም የቅጽ አገልግሎት ያገናኙ።",
    namePlaceholder:"ሙሉ ስም",emailPlaceholder:"name@company.com",messagePlaceholder:"ስለ ድረ-ገጽዎ ጥቂት ዝርዝሮች...",
    footerLine:"ወደፊት ለመሄድ ለተዘጋጁ ንግዶች የተሰሩ ድረ-ገጾች።",backTop:"ወደ ላይ ተመለስ ↑",rights:"መብቶች በሙሉ የተጠበቁ ናቸው።",
    footerNote:"ገለልተኛ የድረ-ገጽ ስቱዲዮ · ከዓለም አቀፍ ጥያቄዎች ጋር",
    missingEmail:"የመገናኛ ቅጹ በሙከራ ሁኔታ ላይ ነው። ከማተምዎ በፊት በscript.js ውስጥ CONTACT_EMAIL ላይ እውነተኛ ኢሜይልዎን ያስገቡ።",
    mailOpened:"የኢሜይል መተግበሪያዎ ከፕሮጀክቱ ዝርዝሮች ጋር መከፈት አለበት። መልዕክቱን ይመርምሩና ይላኩ።"
  }
};

const languageSelect = document.getElementById("language-select");
function setLanguage(lang) {
  const copy = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (copy[key]) el.textContent = copy[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (copy[key]) el.placeholder = copy[key];
  });
  languageSelect.value = lang;
  try { localStorage.setItem("qaoo-language", lang); } catch (_) {}
}
let savedLanguage = "en";
try { savedLanguage = localStorage.getItem("qaoo-language") || "en"; } catch (_) {}
setLanguage(savedLanguage);
languageSelect.addEventListener("change", event => setLanguage(event.target.value));

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("project-form").addEventListener("submit", event => {
  event.preventDefault();
  const status = document.getElementById("form-status");
  const copy = translations[languageSelect.value] || translations.en;
  if (!CONTACT_EMAIL || CONTACT_EMAIL.includes("replace-with-your-email")) {
    status.textContent = copy.missingEmail;
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("QAOO website project enquiry");
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
    "\nBusiness type: " + data.get("business") + "\n\nProject details:\n" + data.get("message")
  );
  window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
  status.textContent = copy.mailOpened;
});