import type { L } from "@/lib/i18n";

const l = (ar: string, en: string): L => ({ ar, en });

export const painPoints: { problem: L; impact: L; service: string; deliverable: L }[] = [
  {
    problem: l("توقف أجهزة الموظفين", "Employee devices stop working"),
    impact: l("ساعات عمل ضائعة بانتظار الحل", "Working hours lost while waiting for a fix"),
    service: "managed-it-support",
    deliverable: l("تذكرة موثقة ومتابعة حتى الإغلاق", "A documented ticket followed to closure"),
  },
  {
    problem: l("تعطل نقاط البيع", "POS failures"),
    impact: l("توقف البيع في الفرع", "Sales stop at the branch"),
    service: "pos-technical-support",
    deliverable: l("سجل حوادث وتصعيد للمورد", "Incident log and vendor escalation"),
  },
  {
    problem: l("تأخر الاستجابة للأعطال", "Slow response to faults"),
    impact: l("تعطل أطول من اللازم", "Longer downtime than necessary"),
    service: "managed-it-support",
    deliverable: l(
      "هدف استجابة أولى محدد في الباقة",
      "A first response target defined in your package",
    ),
  },
  {
    problem: l("عدم وجود مسؤول تقنية معلومات", "No IT owner"),
    impact: l("قرارات تقنية بلا مرجعية", "Technology decisions with no reference point"),
    service: "it-services-management",
    deliverable: l("جهة واحدة لإدارة الخدمات التقنية", "One owner for IT services"),
  },
  {
    problem: l("تعدد موردي الخدمات التقنية", "Too many IT vendors"),
    impact: l("ضياع المسؤولية بين الموردين", "Responsibility lost between vendors"),
    service: "it-services-management",
    deliverable: l("تنسيق ومتابعة الموردين", "Vendor coordination and follow-up"),
  },
  {
    problem: l("عدم وجود سجل للأجهزة", "No device register"),
    impact: l("صعوبة التخطيط للاستبدال", "Replacement is hard to plan"),
    service: "it-services-management",
    deliverable: l("جرد أصول محدّث", "An up-to-date asset inventory"),
  },
  {
    problem: l("تكرار الأعطال دون معالجة أسبابها", "Faults repeat without root causes fixed"),
    impact: l("تكاليف إصلاح متكررة", "Repeated repair costs"),
    service: "preventive-maintenance",
    deliverable: l("فحوصات مجدولة وتوصيات", "Scheduled checks and recommendations"),
  },
  {
    problem: l("صعوبة متابعة الاشتراكات والتراخيص", "Subscriptions and licenses are hard to track"),
    impact: l("انتهاء تراخيص دون علم", "Licenses lapse unnoticed"),
    service: "software-subscription-administration",
    deliverable: l("جرد تراخيص وتنبيهات تجديد", "License inventory and renewal reminders"),
  },
  {
    problem: l("غياب تقارير الأداء والصيانة", "No performance or maintenance reports"),
    impact: l("لا تعرف الإدارة ما تم إنجازه", "Management cannot see what was done"),
    service: "managed-it-support",
    deliverable: l("تقرير خدمة دوري", "A periodic service report"),
  },
];

export const whyUs: { title: L; text: L }[] = [
  {
    title: l("نطاق واضح قبل البدء", "Clear scope before we start"),
    text: l(
      "تعرف ما تشمله الباقة وما لا تشمله قبل أن تشترك.",
      "You know what your package includes and excludes before you subscribe.",
    ),
  },
  {
    title: l("تقارير خدمة دورية", "Regular service reports"),
    text: l(
      "كل طلب موثق، وتقرير يوضح ما تم إنجازه.",
      "Every request is documented, with a report of what was done.",
    ),
  },
  {
    title: l("خدمات ضمن نشاطنا المرخص", "Services within our licensed activities"),
    text: l(
      "نقدم فقط خدمات الدعم والصيانة التقنية وإدارة الخدمات التقنية المرخصة لنا.",
      "We only offer the technical support, maintenance and IT services management we are licensed for.",
    ),
  },
  {
    title: l("خبرة في التشغيل وتجربة العميل", "Operations and customer experience background"),
    text: l(
      "خبرة مهنية تجمع التقنية وإدارة عمليات الخدمة.",
      "Professional experience that combines technology and service operations.",
    ),
  },
  {
    title: l("اشتراكات مرنة", "Flexible subscriptions"),
    text: l(
      "باقات شهرية بحدود واضحة، وحلول مخصصة للفروع المتعددة.",
      "Monthly packages with clear limits, and custom solutions for multiple branches.",
    ),
  },
];

export const howItWorks: { title: L; text: L }[] = [
  {
    title: l("طلب عرض السعر", "Request a quotation"),
    text: l(
      "أخبرنا عن منشأتك وعدد أجهزتك واحتياجك.",
      "Tell us about your business, devices and needs.",
    ),
  },
  {
    title: l("تقييم الاحتياج", "Needs assessment"),
    text: l(
      "نراجع طلبك ونقترح الباقة المناسبة أو عرضاً مخصصاً.",
      "We review your request and propose a package or a custom offer.",
    ),
  },
  {
    title: l("الاتفاق وبدء الخدمة", "Agreement and onboarding"),
    text: l(
      "نوثق نطاق الخدمة ونسجل أجهزتك.",
      "We document the service scope and register your devices.",
    ),
  },
  {
    title: l("دعم وتقارير", "Support and reporting"),
    text: l(
      "تفتح طلباتك ونتابعها، وتستلم تقريراً دورياً.",
      "You raise requests, we follow them up, and you receive a periodic report.",
    ),
  },
];

export const faqs: { q: L; a: L }[] = [
  {
    q: l("ما المناطق التي تغطونها؟", "Which areas do you cover?"),
    a: l(
      "نبدأ بالمنطقة الشرقية: الدمام، الخبر، الظهران، القطيف، سيهات والجبيل. المناطق الأخرى حسب توفر الخدمة.",
      "We start with the Eastern Province: Dammam, Al Khobar, Dhahran, Qatif, Saihat and Jubail. Other regions subject to service availability.",
    ),
  },
  {
    q: l("هل الأسعار شاملة قطع الغيار؟", "Do prices include spare parts?"),
    a: l(
      "لا. الأجهزة وقطع الغيار وتراخيص الأطراف الثالثة والأعمال خارج النطاق غير مشمولة ما لم تُذكر صراحة في الاتفاقية.",
      "No. Hardware, spare parts, third-party licenses and out-of-scope work are excluded unless explicitly included in the agreement.",
    ),
  },
  {
    q: l(
      "ما الفرق بين وقت الاستجابة ووقت الحل؟",
      "What is the difference between response time and resolution time?",
    ),
    a: l(
      "وقت الاستجابة الأولى هو المدة المستهدفة لبدء التعامل مع الطلب. وقت الحل يعتمد على طبيعة العطل.",
      "First response time is the target for starting work on a request. Resolution time depends on the nature of the fault.",
    ),
  },
  {
    q: l("هل تضمنون عدم حدوث تعطل؟", "Do you guarantee zero downtime?"),
    a: l(
      "لا نضمن انعدام التعطل. نعمل على تقليله عبر الدعم المنظم والصيانة الوقائية.",
      "We do not guarantee zero downtime. We work to reduce it through structured support and preventive maintenance.",
    ),
  },
  {
    q: l("ماذا لو تجاوزت حدود الباقة؟", "What if I exceed my package limits?"),
    a: l(
      "نتواصل معك قبل تنفيذ أي عمل إضافي. لا تُحتسب رسوم إضافية دون موافقتك.",
      "We contact you before any additional work. No extra fees are charged without your approval.",
    ),
  },
  {
    q: l("هل تدعمون برامج نقاط البيع؟", "Do you support POS software?"),
    a: l(
      "ندعم أجهزة نقاط البيع والطابعات والاتصال. البرنامج نفسه يدعمه مورده ونحن ننسق معه.",
      "We support POS hardware, printers and connectivity. The software itself is supported by its vendor, and we coordinate with them.",
    ),
  },
  {
    q: l("كيف أشترك؟", "How do I subscribe?"),
    a: l(
      "اطلب عرض سعر من الموقع وسنتواصل معك لتأكيد النطاق والباقة المناسبة.",
      "Request a quotation on this site and we will contact you to confirm the scope and the right package.",
    ),
  },
];

export const experience = {
  eyebrow: l("خبرة المؤسسة", "Our experience"),
  title: l(
    "خبرة مهنية تقف خلف كل خدمة نقدمها",
    "Professional experience behind every service we provide",
  ),
  summary: l(
    "تستند مؤسسة سنا الريحانة إلى خبرة مهنية لدى قيادتها تزيد على 25 عاماً، تجمع بين التقنية وعمليات الخدمة وتجربة العميل.",
    "Sana Alrayhana draws on more than 25 years of professional experience held by its leadership, combining technology, service operations and customer experience.",
  ),
  bio: l(
    "تشمل هذه الخبرة إدارة مراكز عناية العملاء، وضمان الجودة والتدريب، والتحليل الإحصائي، وتخطيط القوى العاملة، ومنصات إدارة علاقات العملاء ومراكز الاتصال، والتحول الرقمي، وتطوير البرمجيات وأتمتة الأعمال.",
    "That experience covers customer care center management, quality assurance and coaching, statistical analysis, workforce planning, CRM and contact center platforms, digital transformation, software development and business automation.",
  ),
  reflection: [
    {
      title: l("خدمة تُدار بانضباط تشغيلي", "Service run with operational discipline"),
      text: l(
        "كل طلب دعم يُسجَّل ويُتابَع حتى إغلاقه، بنطاق واضح وأولوية محددة.",
        "Every support request is logged and followed through to closure, with a clear scope and a set priority.",
      ),
    },
    {
      title: l("تجربة العميل أولاً", "Customer experience first"),
      text: l(
        "نشرح المشكلة والحل بلغة واضحة، ونبقيك على اطلاع حتى ينتهي العمل.",
        "We explain the problem and the fix in plain language and keep you informed until the work is done.",
      ),
    },
    {
      title: l("قرارات مبنية على البيانات", "Decisions based on data"),
      text: l(
        "تقارير الخدمة الدورية توضح ما تم إنجازه وأين تتكرر الأعطال.",
        "Regular service reports show what was done and where faults keep recurring.",
      ),
    },
    {
      title: l("جودة قابلة للقياس", "Quality you can measure"),
      text: l(
        "نراجع أداء الخدمة بانتظام ونحسّن طريقة العمل بناءً على النتائج.",
        "We review service performance regularly and improve how we work based on the results.",
      ),
    },
  ],
  pillars: [
    l("التقنية", "Technology"),
    l("عمليات الأعمال", "Business operations"),
    l("تجربة العميل", "Customer experience"),
    l("إدارة الخدمات", "Service management"),
    l("تحليل البيانات", "Data analytics"),
  ],
  note: l(
    "هذه خبرة مهنية لدى قيادة المؤسسة، وليست مدة عمل المؤسسة نفسها، ولا تعني أن أي جهة عمل سابقة عميل أو شريك.",
    "This is the professional experience of the establishment's leadership, not the length of time the establishment itself has operated, and it does not imply that any former employer is a customer or partner.",
  ),
};

export const licensedActivities: { code: string; name: L }[] = [
  {
    code: "620216",
    name: l("تقديم خدمات الدعم والصيانة التقنية", "Technical support and maintenance services"),
  },
  { code: "620217", name: l("إدارة الخدمات التقنية", "IT services management") },
];

export const cities: { value: string; name: L; eastern: boolean }[] = [
  { value: "dammam", name: l("الدمام", "Dammam"), eastern: true },
  { value: "khobar", name: l("الخبر", "Al Khobar"), eastern: true },
  { value: "dhahran", name: l("الظهران", "Dhahran"), eastern: true },
  { value: "qatif", name: l("القطيف", "Qatif"), eastern: true },
  { value: "saihat", name: l("سيهات", "Saihat"), eastern: true },
  { value: "jubail", name: l("الجبيل", "Jubail"), eastern: true },
  { value: "other", name: l("مدينة أخرى", "Another city"), eastern: false },
];

export const requirementOptions: { value: string; name: L }[] = [
  { value: "remote_support", name: l("دعم عن بُعد", "Remote support") },
  { value: "onsite_support", name: l("دعم في الموقع", "On-site support") },
  { value: "preventive_maintenance", name: l("صيانة وقائية", "Preventive maintenance") },
  { value: "pos_support", name: l("دعم نقاط البيع", "POS support") },
  { value: "it_management", name: l("إدارة الخدمات التقنية", "IT management") },
  { value: "software_subscriptions", name: l("اشتراكات البرامج", "Software subscriptions") },
  { value: "other", name: l("أخرى", "Other") },
];
