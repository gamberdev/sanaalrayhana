import type { L } from "@/lib/i18n";

const l = (ar: string, en: string): L => ({ ar, en });

export type LegalSlug = "privacy" | "terms" | "refund-policy" | "subscription-policy";

export const legalPages: Record<LegalSlug, { title: L; sections: { h: L; p: L }[] }> = {
  privacy: {
    title: l("سياسة الخصوصية", "Privacy Policy"),
    sections: [
      { h: l("البيانات التي نجمعها", "Information we collect"), p: l("نجمع البيانات التي تقدمها عند طلب عرض سعر أو التواصل معنا: اسم المنشأة، اسم مسؤول التواصل، الجوال، البريد الإلكتروني وتفاصيل الاحتياج التقني.", "We collect the information you provide when you request a quotation or contact us: company name, contact person, mobile number, email and details of your IT needs.") },
      { h: l("كيف نستخدمها", "How we use it"), p: l("نستخدم بياناتك للرد على طلبك وإعداد عرض السعر وتقديم الخدمة. لا نرسل رسائل تسويقية دون موافقتك الصريحة.", "We use your information to respond to your request, prepare a quotation and deliver the service. We do not send marketing messages without your explicit consent.") },
      { h: l("المشاركة", "Sharing"), p: l("لا نبيع بياناتك. قد نشاركها مع مزودي خدمة يساعدوننا في تقديم الخدمة وبالقدر اللازم فقط، أو عند وجود التزام نظامي.", "We do not sell your information. We may share it with service providers who help us deliver the service, only as needed, or where required by law.") },
      { h: l("حقوقك", "Your rights"), p: l("يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها عبر صفحة التواصل.", "You can ask to access, correct or delete your information through the contact page.") },
    ],
  },
  terms: {
    title: l("الشروط والأحكام", "Terms and Conditions"),
    sections: [
      { h: l("نطاق الخدمة", "Service scope"), p: l("يحدد نطاق كل خدمة في عرض السعر أو الاتفاقية الموقعة. الأجهزة وقطع الغيار وتراخيص الأطراف الثالثة والأعمال خارج النطاق غير مشمولة ما لم تُذكر صراحة.", "The scope of each service is defined in the quotation or signed agreement. Hardware, spare parts, third-party licenses and out-of-scope work are excluded unless explicitly included.") },
      { h: l("أوقات الاستجابة", "Response times"), p: l("أوقات الاستجابة الأولى أهداف خدمة تُحتسب في ساعات العمل، وليست التزاماً بوقت حل محدد.", "First response times are service targets measured in business hours, not a commitment to a specific resolution time.") },
      { h: l("الرسوم الإضافية", "Additional charges"), p: l("لا تُحتسب أي رسوم إضافية دون موافقة العميل المسبقة.", "No additional charges are applied without the customer's prior approval.") },
      { h: l("تقديم الخدمة", "Service delivery"), p: l("تُقدم الخدمة عن بُعد أو في الموقع حسب الباقة وتوفر الخدمة في منطقة العميل.", "Service is delivered remotely or on site according to the package and service availability in the customer's area.") },
      { h: l("الشكاوى", "Complaints"), p: l("يمكن تقديم الشكاوى عبر صفحة التواصل وسنراجعها ونرد عليها.", "Complaints can be submitted through the contact page; we will review and respond.") },
    ],
  },
  "refund-policy": {
    title: l("سياسة الاسترداد والإلغاء", "Refund and Cancellation Policy"),
    sections: [
      { h: l("الإلغاء", "Cancellation"), p: l("يمكن طلب إلغاء الاشتراك وفق الشروط المتفق عليها في الاتفاقية.", "You can request cancellation of a subscription in line with the terms agreed in your agreement.") },
      { h: l("الاسترداد", "Refunds"), p: l("تُراجع طلبات الاسترداد حسب الخدمة المقدمة فعلياً وشروط الاتفاقية. تفاصيل هذه السياسة قيد المراجعة من مالك المنشأة.", "Refund requests are reviewed against the service actually delivered and the agreement terms. The details of this policy are pending review by the business owner.") },
    ],
  },
  "subscription-policy": {
    title: l("سياسة الاشتراك والتجديد", "Subscription and Renewal Policy"),
    sections: [
      { h: l("دورة الفوترة", "Billing period"), p: l("الاشتراكات شهرية ما لم يُتفق على غير ذلك.", "Subscriptions are monthly unless agreed otherwise.") },
      { h: l("التجديد", "Renewal"), p: l("يتم التجديد يدوياً عبر رابط دفع أو فاتورة. لا يُفعّل التجديد التلقائي إلا بتفويض صريح من العميل وحين يدعمه مزود الدفع.", "Renewal is manual, through a payment link or an invoice. Automatic renewal is only enabled with the customer's explicit authorization and where the payment provider supports it.") },
      { h: l("حدود الباقة", "Package limits"), p: l("تشمل كل باقة عدداً محدداً من الأجهزة وساعات الدعم والزيارات. ما يتجاوز ذلك يُتفق عليه مسبقاً.", "Each package includes a set number of devices, support hours and visits. Anything beyond that is agreed in advance.") },
    ],
  },
};

export const legalDraftNotice = l(
  "مسودة: هذا المحتوى بانتظار مراجعة واعتماد مالك المنشأة قبل النشر النهائي.",
  "Draft: this content is awaiting review and approval by the business owner before final publication.",
);
