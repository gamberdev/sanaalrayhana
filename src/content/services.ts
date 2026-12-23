import type { L } from "@/lib/i18n";

export type ServiceIcon = "headset" | "printer" | "pos" | "workflow" | "shield" | "key";

export type Service = {
  slug: string;
  icon: ServiceIcon;
  name: L;
  summary: L;
  problem: L;
  impact: L;
  scope: L[];
  deliverables: L[];
  exclusions: L[];
  relatedPlans: string[];
  faq: { q: L; a: L }[];
};

const l = (ar: string, en: string): L => ({ ar, en });

const commonExclusions: L[] = [
  l("الأجهزة وقطع الغيار", "Hardware and spare parts"),
  l("تراخيص البرامج من أطراف ثالثة", "Third-party software licenses"),
  l("الأعمال خارج نطاق الاتفاقية ما لم يُتفق عليها كتابياً", "Work outside the agreed scope unless agreed in writing"),
];

export const serviceAvailability = l(
  "متاحة حالياً في المنطقة الشرقية: الدمام، الخبر، الظهران، القطيف، سيهات والجبيل. المناطق الأخرى حسب توفر الخدمة.",
  "Currently available in the Eastern Province: Dammam, Al Khobar, Dhahran, Qatif, Saihat and Jubail. Other regions subject to service availability.",
);

const responseFaq = {
  q: l("ما الفرق بين وقت الاستجابة ووقت الحل؟", "What is the difference between response time and resolution time?"),
  a: l(
    "وقت الاستجابة الأولى هو المدة المستهدفة لبدء التعامل مع طلبك. وقت الحل يعتمد على طبيعة العطل وتوفر القطع أو المورد، ولا يُعد التزاماً بمدة محددة.",
    "First response time is the target for starting work on your request. Resolution time depends on the fault, parts and vendor availability, and is not a fixed commitment.",
  ),
};

export const services: Service[] = [
  {
    slug: "managed-it-support",
    icon: "headset",
    name: l("الدعم التقني المُدار", "Managed IT Support"),
    summary: l(
      "جهة واحدة تتابع طلبات موظفيك التقنية عن بُعد وفي الموقع، مع تقارير شهرية واضحة.",
      "One point of contact for your team's IT requests, remote and on site, with clear monthly reports.",
    ),
    problem: l(
      "لا يوجد مسؤول تقنية معلومات، والأعطال تُحل بشكل فردي دون متابعة.",
      "There is no IT owner, and faults are handled one by one with no follow-up.",
    ),
    impact: l(
      "يتوقف الموظفون عن العمل بانتظار حل، وتتكرر الأعطال نفسها.",
      "Staff stop working while they wait, and the same faults keep coming back.",
    ),
    scope: [
      l("الدعم التقني عن بُعد", "Remote technical support"),
      l("دعم حواسيب الموظفين", "Employee computer support"),
      l("إدارة التذاكر التقنية", "Technical ticket management"),
      l("صيانة مجدولة", "Scheduled maintenance"),
      l("التنسيق مع الموردين", "Vendor coordination"),
    ],
    deliverables: [
      l("سجل موثق لكل طلب دعم", "A documented record of every support request"),
      l("تقرير خدمة شهري", "Monthly service report"),
    ],
    exclusions: commonExclusions,
    relatedPlans: ["starter", "business", "managed"],
    faq: [responseFaq],
  },
  {
    slug: "office-equipment-maintenance",
    icon: "printer",
    name: l("صيانة أجهزة ومعدات المكاتب", "Office Equipment Maintenance"),
    summary: l(
      "صيانة الحواسيب والطابعات والملحقات مع تقارير عن حالة الأجهزة.",
      "Maintenance for computers, printers and peripherals, with equipment condition reports.",
    ),
    problem: l("أجهزة المكتب تتعطل دون سجل لحالتها أو تاريخ صيانتها.", "Office devices fail with no record of their condition or service history."),
    impact: l("تأخر في العمل اليومي وقرارات استبدال غير مبنية على بيانات.", "Daily work slows down and replacement decisions are made without data."),
    scope: [
      l("الحواسيب المكتبية والمحمولة", "Desktop and laptop computers"),
      l("الطابعات", "Printers"),
      l("الملحقات", "Peripherals"),
      l("الصيانة الوقائية", "Preventive maintenance"),
    ],
    deliverables: [l("تقارير حالة الأجهزة", "Equipment condition reports"), l("سجل صيانة لكل جهاز", "A maintenance record for each device")],
    exclusions: commonExclusions,
    relatedPlans: ["starter", "business"],
    faq: [responseFaq],
  },
  {
    slug: "pos-technical-support",
    icon: "pos",
    name: l("دعم نقاط البيع", "POS Technical Support"),
    summary: l(
      "دعم أجهزة نقاط البيع وطابعات الإيصالات والاتصال، مع متابعة الحوادث والتصعيد للمورد.",
      "Support for POS hardware, receipt printers and connectivity, with incident tracking and vendor escalation.",
    ),
    problem: l("تعطل نقطة البيع في وقت الذروة دون جهة واضحة للمتابعة.", "A point of sale fails at peak time with no clear owner to chase it."),
    impact: l("توقف البيع في الفرع وتأخر خدمة العملاء.", "Sales stop at the branch and customers wait."),
    scope: [
      l("أجهزة نقاط البيع", "POS hardware"),
      l("طابعات الإيصالات", "Receipt printers"),
      l("تنسيق الاتصال والشبكة", "Connectivity coordination"),
      l("التصعيد إلى مورد النظام", "Vendor escalation"),
      l("دعم الفروع", "Branch support"),
      l("متابعة الحوادث", "Incident tracking"),
    ],
    deliverables: [l("سجل حوادث لكل فرع", "An incident log per branch"), l("متابعة التصعيد حتى الإغلاق", "Escalation follow-up until closure")],
    exclusions: [
      l(
        "دعم برنامج نقاط البيع نفسه: يقدمه مورد النظام، ودورنا التنسيق والتصعيد",
        "Support for the POS software itself: this is provided by the system vendor; our role is coordination and escalation",
      ),
      ...commonExclusions,
    ],
    relatedPlans: ["business", "managed", "custom"],
    faq: [
      {
        q: l("هل تدعمون برنامج الكاشير نفسه؟", "Do you support the POS software itself?"),
        a: l(
          "ندعم الأجهزة والطابعات والاتصال. برامج نقاط البيع المملوكة لمورديها يدعمها المورد، ونحن ننسق معه ونتابع التصعيد.",
          "We support the hardware, printers and connectivity. Proprietary POS software is supported by its vendor; we coordinate with them and follow up the escalation.",
        ),
      },
      responseFaq,
    ],
  },
  {
    slug: "it-services-management",
    icon: "workflow",
    name: l("إدارة الخدمات التقنية", "IT Services Management"),
    summary: l(
      "إدارة منظمة للأصول والطلبات والموردين والاشتراكات، مع تقارير تشغيلية.",
      "Structured management of assets, requests, vendors and subscriptions, with operations reporting.",
    ),
    problem: l("تعدد الموردين وعدم وجود سجل للأجهزة أو الاشتراكات.", "Many vendors and no register of devices or subscriptions."),
    impact: l("صعوبة في معرفة ما تملكه المنشأة وما يُدفع مقابله.", "It is hard to know what the business owns and what it pays for."),
    scope: [
      l("جرد الأصول التقنية", "Asset inventory"),
      l("إدارة طلبات الخدمة", "Service request management"),
      l("التنسيق مع الموردين", "Vendor coordination"),
      l("متابعة الاشتراكات", "Subscription tracking"),
      l("جدولة الصيانة", "Maintenance scheduling"),
    ],
    deliverables: [l("سجل أصول محدّث", "An up-to-date asset register"), l("تقرير عمليات تقنية", "Technical operations report")],
    exclusions: commonExclusions,
    relatedPlans: ["managed", "custom"],
    faq: [responseFaq],
  },
  {
    slug: "preventive-maintenance",
    icon: "shield",
    name: l("الصيانة الوقائية", "Preventive Maintenance"),
    summary: l(
      "فحوصات مجدولة لاكتشاف المشكلات مبكراً، مع توصيات استبدال وسجلات صيانة.",
      "Scheduled inspections to catch issues early, with replacement recommendations and maintenance records.",
    ),
    problem: l("تتكرر الأعطال لأن أسبابها لا تُعالج.", "Faults repeat because their causes are never addressed."),
    impact: l("تكاليف إصلاح متكررة وتعطل يمكن تقليله.", "Repeated repair costs and downtime that could be reduced."),
    scope: [
      l("فحوصات مجدولة", "Scheduled inspections"),
      l("فحص صحة الأجهزة", "Equipment health checks"),
      l("سجلات الصيانة", "Maintenance records"),
      l("توصيات الاستبدال", "Replacement recommendations"),
    ],
    deliverables: [l("تقارير شهرية أو ربع سنوية", "Monthly or quarterly reports")],
    exclusions: commonExclusions,
    relatedPlans: ["business", "managed"],
    faq: [
      {
        q: l("هل تضمن الصيانة الوقائية عدم حدوث أعطال؟", "Does preventive maintenance guarantee no faults?"),
        a: l(
          "لا. تساعد على تقليل الأعطال المتكررة واكتشاف المشكلات مبكراً، ولا تضمن انعدام التعطل.",
          "No. It helps reduce repeat faults and find issues early; it does not guarantee zero downtime.",
        ),
      },
    ],
  },
  {
    slug: "software-subscription-administration",
    icon: "key",
    name: l("إدارة اشتراكات البرامج", "Software Subscription Administration"),
    summary: l(
      "جرد التراخيص ومتابعة التجديدات والمستخدمين المصرح لهم وتكاليف الاشتراكات.",
      "License inventory, renewal tracking, authorized users and subscription cost reporting.",
    ),
    problem: l("صعوبة متابعة الاشتراكات والتراخيص ومواعيد تجديدها.", "Subscriptions, licenses and renewal dates are hard to keep track of."),
    impact: l("انتهاء تراخيص دون علم أو دفع مقابل مستخدمين غير فعّالين.", "Licenses lapse unnoticed, or you pay for users who are no longer active."),
    scope: [
      l("جرد التراخيص", "License inventory"),
      l("متابعة التجديد", "Renewal tracking"),
      l("إدارة المستخدمين المصرح لهم", "Authorized user administration"),
      l("التنسيق مع الموردين", "Vendor coordination"),
    ],
    deliverables: [l("تقرير تكاليف الاشتراكات", "Subscription cost report"), l("تنبيهات التجديد", "Renewal reminders")],
    exclusions: commonExclusions,
    relatedPlans: ["managed", "custom"],
    faq: [responseFaq],
  },
];

export function findService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
