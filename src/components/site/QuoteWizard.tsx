import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cities, requirementOptions } from "@/content/general";
import { industries } from "@/content/industries";
import { submitQuoteRequest } from "@/lib/leads.functions";
import { CUSTOM_PLAN, formatSar, recommendPlan } from "@/lib/plans";
import { siteConfigQuery } from "@/lib/site-query";

import { ContactTimePicker } from "./ContactTimePicker";
import { LLink } from "./LLink";
import { useT } from "./useT";

const initial = {
  companyName: "",
  industry: "",
  city: "",
  branches: "1",
  employees: "",
  devices: "",
  otherRequirements: "",
  contactPerson: "",
  jobTitle: "",
  phone: "",
  email: "",
  preferredContactTime: "",
  painPoints: "",
  trap: "",
};

export function QuoteWizard() {
  const { lang, t, tl } = useT();
  const { data: config } = useSuspenseQuery(siteConfigQuery);
  const send = useServerFn(submitQuoteRequest);
  const mutation = useMutation({ mutationFn: send });
  const [step, setStep] = useState(0);
  const [f, setF] = useState(initial);
  const [services, setServices] = useState<string[]>([]);
  const [privacy, setPrivacy] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [error, setError] = useState("");
  const set = (k: keyof typeof initial) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }));
  const int = (s: string) => {
    const n = Number.parseInt(s, 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };

  const steps = [
    t("بيانات المنشأة", "Company"),
    t("الخدمات المطلوبة", "Requirements"),
    t("بيانات التواصل", "Contact"),
    t("الباقة المقترحة", "Recommended package"),
  ];

  const recommended = recommendPlan(
    { devices: int(f.devices), branches: int(f.branches), services },
    config.plans.map((p) => ({ slug: p.slug, deviceLimit: p.deviceLimit, branchLimit: p.branchLimit, displayOrder: p.displayOrder })),
  );
  const plan = config.plans.find((p) => p.slug === recommended);
  const outsideRegion = cities.find((c) => c.value === f.city)?.eastern === false;

  const validate = (s: number): string => {
    if (s === 0) {
      if (f.companyName.trim().length < 2) return t("يرجى إدخال اسم المنشأة.", "Please enter the company name.");
      if (!f.industry || !f.city) return t("يرجى اختيار القطاع والمدينة.", "Please choose the industry and city.");
      if (int(f.branches) < 1 || int(f.devices) < 1) return t("يرجى إدخال عدد الفروع والأجهزة.", "Please enter the number of branches and devices.");
    }
    if (s === 1 && services.length === 0) return t("يرجى اختيار خدمة واحدة على الأقل.", "Please choose at least one service.");
    if (s === 2) {
      if (f.contactPerson.trim().length < 2) return t("يرجى إدخال اسم مسؤول التواصل.", "Please enter the contact person.");
      if (!/^[+0-9\s-]{8,20}$/.test(f.phone.trim())) return t("يرجى إدخال رقم جوال صحيح.", "Please enter a valid mobile number.");
      if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return t("يرجى إدخال بريد إلكتروني صحيح.", "Please enter a valid email.");
      if (!privacy) return t("يرجى الموافقة على سياسة الخصوصية.", "Please agree to the privacy policy.");
    }
    return "";
  };

  const next = () => {
    const msg = validate(step);
    setError(msg);
    if (!msg) setStep((s) => s + 1);
  };

  const submit = () => {
    const failed = t("تعذر إرسال الطلب. حاول مرة أخرى.", "The request could not be sent. Please try again.");
    setError("");
    mutation.mutate(
      {
        data: {
          lang,
          companyName: f.companyName,
          industry: f.industry,
          city: f.city,
          branches: int(f.branches),
          employees: int(f.employees),
          devices: int(f.devices),
          services,
          otherRequirements: f.otherRequirements,
          contactPerson: f.contactPerson,
          jobTitle: f.jobTitle,
          phone: f.phone.trim(),
          email: f.email.trim(),
          preferredContactTime: f.preferredContactTime,
          painPoints: f.painPoints,
          privacyConsent: true,
          marketingConsent: marketing,
          trap: f.trap,
        },
      },
      { onSuccess: (r) => { if (!r.ok) setError(failed); }, onError: () => setError(failed) },
    );
  };

  if (mutation.data?.ok) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-card" role="status">
        <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-navy">{t("تم استلام طلبك", "Your request has been received")}</h2>
        <p className="mt-3 text-muted-foreground">{t("الرقم المرجعي لطلبك:", "Your reference number:")}</p>
        <p className="mt-1 text-2xl font-bold tracking-wider text-primary" dir="ltr" data-testid="quote-reference">
          {mutation.data.reference}
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          {t("سنراجع طلبك ونتواصل معك لإعداد عرض السعر.", "We will review your request and contact you to prepare the quotation.")}
        </p>
      </div>
    );
  }

  const dir = lang === "ar" ? "rtl" : "ltr";
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card md:p-8">
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label={t("خطوات الطلب", "Request steps")}>
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <span className={`block h-1.5 rounded-full ${i <= step ? "bg-primary" : "bg-muted"}`} />
            <span className={`mt-2 hidden text-xs font-medium sm:block ${i === step ? "text-navy" : "text-muted-foreground"}`}>
              {i + 1}. {s}
            </span>
          </li>
        ))}
      </ol>
      <h2 className="mb-6 text-xl font-bold text-navy">{steps[step]}</h2>

      {step === 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="q-company">{t("اسم المنشأة", "Company name")}</Label>
            <Input id="q-company" value={f.companyName} onChange={set("companyName")} maxLength={200} autoComplete="organization" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="q-industry">{t("القطاع", "Industry")}</Label>
            <Select dir={dir} value={f.industry} onValueChange={(v) => setF((x) => ({ ...x, industry: v }))}>
              <SelectTrigger id="q-industry" className="w-full"><SelectValue placeholder={t("اختر القطاع", "Choose industry")} /></SelectTrigger>
              <SelectContent>
                {industries.map((i) => (
                  <SelectItem key={i.slug} value={i.slug}>{tl(i.name)}</SelectItem>
                ))}
                <SelectItem value="other">{t("قطاع آخر", "Another industry")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="q-city">{t("المدينة", "City")}</Label>
            <Select dir={dir} value={f.city} onValueChange={(v) => setF((x) => ({ ...x, city: v }))}>
              <SelectTrigger id="q-city" className="w-full"><SelectValue placeholder={t("اختر المدينة", "Choose city")} /></SelectTrigger>
              <SelectContent>
                {cities.map((c) => (
                  <SelectItem key={c.value} value={c.value}>{tl(c.name)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="q-branches">{t("عدد الفروع", "Number of branches")}</Label>
            <Input id="q-branches" type="number" min={1} dir="ltr" inputMode="numeric" value={f.branches} onChange={set("branches")} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="q-devices">{t("عدد الأجهزة", "Number of devices")}</Label>
            <Input id="q-devices" type="number" min={1} dir="ltr" inputMode="numeric" value={f.devices} onChange={set("devices")} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="q-employees">{t("عدد الموظفين (اختياري)", "Number of employees (optional)")}</Label>
            <Input id="q-employees" type="number" min={0} dir="ltr" inputMode="numeric" value={f.employees} onChange={set("employees")} />
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-5">
          <fieldset className="grid gap-3 sm:grid-cols-2">
            <legend className="sr-only">{t("الخدمات المطلوبة", "Requirements")}</legend>
            {requirementOptions.map((o) => (
              <div key={o.value} className="flex items-center gap-3 rounded-lg border border-border p-3">
                <Checkbox
                  id={`q-svc-${o.value}`}
                  checked={services.includes(o.value)}
                  onCheckedChange={(v) => setServices((s) => (v === true ? [...s, o.value] : s.filter((x) => x !== o.value)))}
                />
                <Label htmlFor={`q-svc-${o.value}`} className="flex-1 font-normal">{tl(o.name)}</Label>
              </div>
            ))}
          </fieldset>
          <div className="grid gap-2">
            <Label htmlFor="q-other">{t("تفاصيل إضافية (اختياري)", "Additional details (optional)")}</Label>
            <Textarea id="q-other" rows={3} value={f.otherRequirements} onChange={set("otherRequirements")} maxLength={1000} />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="q-person">{t("مسؤول التواصل", "Contact person")}</Label>
            <Input id="q-person" value={f.contactPerson} onChange={set("contactPerson")} maxLength={150} autoComplete="name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="q-title">{t("المسمى الوظيفي (اختياري)", "Job title (optional)")}</Label>
            <Input id="q-title" value={f.jobTitle} onChange={set("jobTitle")} maxLength={150} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="q-phone">{t("جوال العمل", "Business mobile")}</Label>
            <Input id="q-phone" type="tel" dir="ltr" value={f.phone} onChange={set("phone")} maxLength={20} autoComplete="tel" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="q-email">{t("بريد العمل", "Business email")}</Label>
            <Input id="q-email" type="email" dir="ltr" value={f.email} onChange={set("email")} maxLength={255} autoComplete="email" />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="q-time">{t("الوقت المفضل للتواصل (اختياري)", "Preferred contact time (optional)")}</Label>
            <ContactTimePicker id="q-time" value={f.preferredContactTime} onChange={(v) => setF((p) => ({ ...p, preferredContactTime: v }))} />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="q-pain">{t("المشكلات التقنية الحالية (اختياري)", "Current technical problems (optional)")}</Label>
            <Textarea id="q-pain" rows={3} value={f.painPoints} onChange={set("painPoints")} maxLength={2000} />
            <p className="text-xs text-muted-foreground">
              {t("لا تكتب كلمات مرور أو بيانات دفع هنا.", "Do not include passwords or payment details here.")}
            </p>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={f.trap} onChange={set("trap")} />
          <div className="flex items-start gap-3 sm:col-span-2">
            <Checkbox id="q-privacy" checked={privacy} onCheckedChange={(v) => setPrivacy(v === true)} />
            <Label htmlFor="q-privacy" className="text-sm font-normal leading-relaxed">
              {t("أوافق على", "I agree to the")}{" "}
              <LLink to="/privacy" className="font-medium text-primary underline underline-offset-4">
                {t("سياسة الخصوصية", "privacy policy")}
              </LLink>
            </Label>
          </div>
          <div className="flex items-start gap-3 sm:col-span-2">
            <Checkbox id="q-marketing" checked={marketing} onCheckedChange={(v) => setMarketing(v === true)} />
            <Label htmlFor="q-marketing" className="text-sm font-normal leading-relaxed">
              {t("أوافق على استلام رسائل تسويقية (اختياري)", "I agree to receive marketing messages (optional)")}
            </Label>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="grid gap-5">
          <div className="rounded-xl border border-primary bg-accent p-6" data-testid="recommended-plan" data-plan={recommended}>
            <p className="text-sm font-medium text-primary">{t("بناءً على بياناتك نقترح", "Based on your details we suggest")}</p>
            <p className="mt-1 text-2xl font-bold text-navy">
              {plan ? (lang === "ar" ? plan.nameAr : plan.nameEn) : t("عرض سعر مخصص", "A custom quotation")}
            </p>
            {plan && plan.monthlyPriceMinor !== null && (
              <p className="mt-1 text-muted-foreground">
                <span dir="ltr">{formatSar(plan.monthlyPriceMinor, lang)}</span> {t("ريال / شهرياً", "SAR / month")}
              </p>
            )}
            {recommended === CUSTOM_PLAN && (
              <p className="mt-2 text-sm text-muted-foreground">
                {t("احتياجك يتجاوز حدود الباقات القياسية، وسنعد لك عرضاً مخصصاً.", "Your needs go beyond the standard package limits, so we will prepare a custom offer.")}
              </p>
            )}
          </div>
          {outsideRegion && (
            <p className="text-sm text-muted-foreground">
              {t("الخدمة خارج المنطقة الشرقية تخضع لتوفرها، وسنؤكد ذلك عند التواصل.", "Service outside the Eastern Province is subject to availability; we will confirm when we contact you.")}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {t("هذا اقتراح أولي. عرض السعر النهائي يُعد بعد مراجعة طلبك.", "This is an initial suggestion. The final quotation is prepared after we review your request.")}
          </p>
        </div>
      )}

      {error && <p role="alert" className="mt-5 text-sm font-medium text-destructive">{error}</p>}
      <div className="mt-8 flex flex-wrap justify-between gap-3">
        <Button type="button" variant="outline" onClick={() => { setError(""); setStep((s) => s - 1); }} disabled={step === 0 || mutation.isPending}>
          {t("السابق", "Back")}
        </Button>
        {step < 3 ? (
          <Button type="button" onClick={next}>{t("التالي", "Next")}</Button>
        ) : (
          <Button type="button" onClick={submit} disabled={mutation.isPending}>
            {mutation.isPending ? t("جارٍ الإرسال…", "Sending…") : t("إرسال الطلب", "Submit request")}
          </Button>
        )}
      </div>
    </div>
  );
}
