import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactMessage } from "@/lib/leads.functions";

import { LLink } from "./LLink";
import { useT } from "./useT";

export function ContactForm() {
  const { lang, t } = useT();
  const send = useServerFn(submitContactMessage);
  const [f, setF] = useState({ name: "", email: "", phone: "", subject: "", message: "", trap: "" });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const mutation = useMutation({ mutationFn: send });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }));

  if (mutation.data?.ok) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-card" role="status">
        <CheckCircle2 className="mx-auto size-10 text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-bold text-navy">{t("تم استلام رسالتك", "Your message has been received")}</h2>
        <p className="mt-2 text-muted-foreground">{t("سنراجعها ونتواصل معك.", "We will review it and get back to you.")}</p>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(f.email.trim()) || f.message.trim().length < 5) {
      setError(t("يرجى إدخال الاسم وبريد إلكتروني صحيح ورسالتك.", "Please enter your name, a valid email and your message."));
      return;
    }
    if (f.phone.trim() !== "" && !/^[+0-9\s-]{8,20}$/.test(f.phone.trim())) {
      setError(t("رقم الجوال غير صحيح.", "The mobile number is not valid."));
      return;
    }
    if (!consent) {
      setError(t("يرجى الموافقة على سياسة الخصوصية.", "Please agree to the privacy policy."));
      return;
    }
    setError("");
    mutation.mutate(
      { data: { ...f, phone: f.phone.trim(), lang, privacyConsent: true } },
      { onSuccess: (r) => { if (!r.ok) setError(t("تعذر إرسال الرسالة. حاول مرة أخرى.", "The message could not be sent. Please try again.")); },
        onError: () => setError(t("تعذر إرسال الرسالة. حاول مرة أخرى.", "The message could not be sent. Please try again.")) },
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-2xl border border-border bg-card p-6 shadow-card md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="c-name">{t("الاسم", "Name")}</Label>
          <Input id="c-name" value={f.name} onChange={set("name")} maxLength={150} autoComplete="name" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-email">{t("البريد الإلكتروني", "Email")}</Label>
          <Input id="c-email" type="email" dir="ltr" value={f.email} onChange={set("email")} maxLength={255} autoComplete="email" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-phone">{t("رقم الجوال (اختياري)", "Mobile number (optional)")}</Label>
          <Input id="c-phone" type="tel" dir="ltr" value={f.phone} onChange={set("phone")} maxLength={20} autoComplete="tel" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-subject">{t("الموضوع (اختياري)", "Subject (optional)")}</Label>
          <Input id="c-subject" value={f.subject} onChange={set("subject")} maxLength={200} />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="c-message">{t("رسالتك", "Your message")}</Label>
        <Textarea id="c-message" rows={5} value={f.message} onChange={set("message")} maxLength={3000} />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={f.trap} onChange={set("trap")} />
      <div className="flex items-start gap-3">
        <Checkbox id="c-consent" checked={consent} onCheckedChange={(v) => setConsent(v === true)} />
        <Label htmlFor="c-consent" className="text-sm font-normal leading-relaxed">
          {t("أوافق على", "I agree to the")}{" "}
          <LLink to="/privacy" className="font-medium text-primary underline underline-offset-4">
            {t("سياسة الخصوصية", "privacy policy")}
          </LLink>
        </Label>
      </div>
      {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
      <Button type="submit" size="lg" disabled={mutation.isPending} className="w-full sm:w-fit">
        {mutation.isPending ? t("جارٍ الإرسال…", "Sending…") : t("إرسال الرسالة", "Send message")}
      </Button>
    </form>
  );
}
