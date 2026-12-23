import type { L } from "@/lib/i18n";

export type Industry = {
  slug: string;
  name: L;
  intro: L;
  problems: L[];
  services: string[];
  recommendedPlan: string;
  workflow: L[];
  benefits: L[];
};

const l = (ar: string, en: string): L => ({ ar, en });

const standardWorkflow = (first: L): L[] => [
  first,
  l("تسجيل الطلب كتذكرة وتحديد أولويته", "The request is logged as a ticket and prioritized"),
  l("محاولة الحل عن بُعد، ثم زيارة ميدانية عند الحاجة", "We try to resolve it remotely, then visit on site if needed"),
  l("توثيق ما تم وإدراجه في التقرير الدوري", "The work is documented and included in the periodic report"),
];

export const industries: Industry[] = [
  {
    slug: "restaurants-cafes",
    name: l("المطاعم والمقاهي", "Restaurants and Cafes"),
    intro: l("نقاط البيع وطابعات الطلبات هي قلب التشغيل اليومي.", "Points of sale and order printers are the heart of daily operations."),
    problems: [
      l("تعطل الكاشير أو طابعة المطبخ وقت الذروة", "The till or kitchen printer fails at peak time"),
      l("انقطاع الاتصال بين الفروع والنظام", "Connectivity drops between branches and the system"),
      l("عدم وضوح من يتابع المورد", "No one clearly owns vendor follow-up"),
    ],
    services: ["pos-technical-support", "preventive-maintenance", "managed-it-support"],
    recommendedPlan: "business",
    workflow: standardWorkflow(l("الفرع يبلّغ عن تعطل طابعة الإيصالات", "A branch reports a receipt printer failure")),
    benefits: [
      l("جهة واحدة لمتابعة أعطال نقاط البيع", "One owner for POS incidents"),
      l("سجل حوادث لكل فرع", "An incident log per branch"),
      l("فحوصات مجدولة للأجهزة", "Scheduled equipment checks"),
    ],
  },
  {
    slug: "retail-stores",
    name: l("متاجر التجزئة", "Retail Stores"),
    intro: l("استمرارية البيع تعتمد على أجهزة تعمل في كل فرع.", "Continuous selling depends on working devices in every branch."),
    problems: [
      l("أعطال أجهزة الكاشير والماسحات", "Till and scanner faults"),
      l("أجهزة قديمة دون خطة استبدال", "Ageing devices with no replacement plan"),
      l("تعدد الموردين", "Multiple vendors"),
    ],
    services: ["pos-technical-support", "office-equipment-maintenance", "it-services-management"],
    recommendedPlan: "business",
    workflow: standardWorkflow(l("المتجر يبلّغ عن جهاز كاشير لا يعمل", "The store reports a till that will not start")),
    benefits: [
      l("متابعة منظمة للأعطال", "Structured incident follow-up"),
      l("توصيات استبدال مبنية على حالة الأجهزة", "Replacement recommendations based on device condition"),
      l("تنسيق مع الموردين", "Vendor coordination"),
    ],
  },
  {
    slug: "real-estate-offices",
    name: l("المكاتب العقارية", "Real Estate Offices"),
    intro: l("موظفون يعتمدون على الحواسيب والطابعات والبريد يومياً.", "Teams that rely on computers, printers and email every day."),
    problems: [
      l("أعطال الطابعات والماسحات", "Printer and scanner faults"),
      l("صعوبة متابعة اشتراكات البرامج", "Software subscriptions are hard to track"),
      l("لا يوجد مسؤول تقني", "No IT owner"),
    ],
    services: ["managed-it-support", "office-equipment-maintenance", "software-subscription-administration"],
    recommendedPlan: "starter",
    workflow: standardWorkflow(l("موظف يبلّغ عن مشكلة في الطباعة", "An employee reports a printing problem")),
    benefits: [l("دعم سريع للموظفين عن بُعد", "Quick remote support for staff"), l("سجل للأجهزة والاشتراكات", "A register of devices and subscriptions"), l("تقرير خدمة دوري", "A periodic service report")],
  },
  {
    slug: "professional-services",
    name: l("الخدمات المهنية", "Professional Services"),
    intro: l("مكاتب المحاسبة والمحاماة والاستشارات تحتاج أجهزة موثوقة.", "Accounting, legal and consulting offices need dependable devices."),
    problems: [
      l("توقف أجهزة الموظفين", "Employee devices stop working"),
      l("تراخيص تنتهي دون تنبيه", "Licenses expire without warning"),
      l("غياب تقارير الصيانة", "No maintenance reporting"),
    ],
    services: ["managed-it-support", "software-subscription-administration", "preventive-maintenance"],
    recommendedPlan: "business",
    workflow: standardWorkflow(l("موظف يطلب دعماً لحاسوبه", "An employee asks for help with a computer")),
    benefits: [l("متابعة التجديدات", "Renewal tracking"), l("صيانة مجدولة", "Scheduled maintenance"), l("تقارير واضحة للإدارة", "Clear reports for management")],
  },
  {
    slug: "construction-companies",
    name: l("شركات المقاولات", "Construction Companies"),
    intro: l("مكتب رئيسي ومواقع عمل تحتاج تنسيقاً تقنياً.", "A head office and work sites that need IT coordination."),
    problems: [
      l("أجهزة موزعة دون جرد", "Devices spread out with no inventory"),
      l("تعدد الموردين والاشتراكات", "Many vendors and subscriptions"),
      l("تأخر الاستجابة للأعطال", "Slow response to faults"),
    ],
    services: ["it-services-management", "managed-it-support", "office-equipment-maintenance"],
    recommendedPlan: "managed",
    workflow: standardWorkflow(l("المكتب الرئيسي يطلب تجهيز حاسوب لموظف جديد", "Head office asks for a computer to be set up for a new employee")),
    benefits: [l("سجل أصول محدّث", "An up-to-date asset register"), l("جهة واحدة للتنسيق مع الموردين", "One point of vendor coordination"), l("تقرير إداري شهري", "Monthly management report")],
  },
  {
    slug: "industrial-service-companies",
    name: l("شركات الخدمات الصناعية", "Industrial Service Companies"),
    intro: l("عمليات مكتبية تدعم العمل الميداني وتحتاج استمرارية.", "Office operations that support field work and need continuity."),
    problems: [
      l("تكرار الأعطال دون معالجة أسبابها", "Faults repeat without their causes being fixed"),
      l("عدم وجود سجل للأجهزة", "No device register"),
      l("غياب تقارير الأداء", "No performance reporting"),
    ],
    services: ["it-services-management", "preventive-maintenance", "managed-it-support"],
    recommendedPlan: "managed",
    workflow: standardWorkflow(l("قسم العمليات يبلّغ عن عطل متكرر في جهاز", "Operations reports a recurring fault on a device")),
    benefits: [l("صيانة وقائية مجدولة", "Scheduled preventive maintenance"), l("جرد أصول", "Asset inventory"), l("تقارير تشغيلية", "Operations reports")],
  },
  {
    slug: "training-centers",
    name: l("مراكز التدريب", "Training Centers"),
    intro: l("قاعات وأجهزة يجب أن تكون جاهزة قبل كل دورة.", "Rooms and devices that must be ready before every course."),
    problems: [
      l("أجهزة القاعات غير جاهزة وقت التدريب", "Classroom devices not ready at training time"),
      l("أعطال أجهزة العرض والطابعات", "Projector and printer faults"),
      l("تراخيص برامج متعددة", "Multiple software licenses"),
    ],
    services: ["preventive-maintenance", "office-equipment-maintenance", "software-subscription-administration"],
    recommendedPlan: "business",
    workflow: standardWorkflow(l("المركز يطلب فحص أجهزة قاعة قبل دورة", "The center asks for a classroom check before a course")),
    benefits: [l("فحوصات مجدولة قبل الدورات", "Scheduled checks before courses"), l("متابعة التراخيص", "License tracking"), l("سجل صيانة", "Maintenance records")],
  },
  {
    slug: "small-offices",
    name: l("المكاتب الصغيرة", "Small Offices"),
    intro: l("عدد محدود من الأجهزة، ولا حاجة لموظف تقني متفرغ.", "A handful of devices, and no need for a full-time IT hire."),
    problems: [
      l("لا يوجد مسؤول تقنية معلومات", "No IT owner"),
      l("أعطال صغيرة تعطل العمل", "Small faults that hold up work"),
      l("لا يوجد سجل للأجهزة", "No device register"),
    ],
    services: ["managed-it-support", "office-equipment-maintenance"],
    recommendedPlan: "starter",
    workflow: standardWorkflow(l("موظف يبلّغ عن بطء في حاسوبه", "An employee reports a slow computer")),
    benefits: [l("دعم عن بُعد عند الحاجة", "Remote support when needed"), l("زيارة مجدولة دورية", "A periodic scheduled visit"), l("تكلفة شهرية واضحة", "A clear monthly cost")],
  },
];

export function findIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
