import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import type { ContactMessageInput, QuoteRequestInput } from "./leads-schema";
import { recommendPlan } from "./plans";

const PRIVACY_TEXT = {
  ar: "أوافق على سياسة الخصوصية ومعالجة بياناتي للرد على طلبي.",
  en: "I agree to the privacy policy and to my data being processed to respond to my request.",
};
const MARKETING_TEXT = {
  ar: "أوافق على استلام رسائل تسويقية.",
  en: "I agree to receive marketing messages.",
};

function makeReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  let code = "";
  for (const b of bytes) code += alphabet[b % alphabet.length];
  const now = new Date();
  const ym = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  return `SR-${ym}-${code}`;
}

export type QuoteResult = { ok: true; reference: string; recommendedPlan: string } | { ok: false };

export async function saveQuoteRequest(data: QuoteRequestInput): Promise<QuoteResult> {
  const { data: plans, error: plansError } = await supabaseAdmin
    .from("plans")
    .select("slug,device_limit,branch_limit,display_order")
    .eq("is_active", true);
  if (plansError) {
    console.error("plans read failed", plansError);
    return { ok: false };
  }
  const recommended = recommendPlan(
    { devices: data.devices, branches: data.branches, services: data.services },
    plans.map((p) => ({ slug: p.slug, deviceLimit: p.device_limit, branchLimit: p.branch_limit, displayOrder: p.display_order })),
  );
  const id = crypto.randomUUID();
  const reference = makeReference();
  const followUpAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  const { error } = await supabaseAdmin.from("leads").insert({
    id,
    reference,
    company_name: data.companyName,
    industry: data.industry || null,
    city: data.city || null,
    branches: data.branches,
    employees: data.employees,
    devices: data.devices,
    requested_services: data.services,
    other_requirements: data.otherRequirements || null,
    contact_person: data.contactPerson,
    job_title: data.jobTitle || null,
    phone: data.phone,
    email: data.email,
    preferred_contact_time: data.preferredContactTime || null,
    pain_points: data.painPoints || null,
    recommended_plan_slug: recommended,
    source: data.trap ? "website_quote_form_suspected_bot" : "website_quote_form",
    language: data.lang,
    next_follow_up_at: followUpAt,
  });
  if (error) {
    console.error("lead insert failed", error);
    return { ok: false };
  }

  const related = await Promise.all([
    supabaseAdmin.from("consent_records").insert([
      { lead_id: id, consent_type: "privacy", granted: true, consent_text: PRIVACY_TEXT[data.lang], language: data.lang },
      { lead_id: id, consent_type: "marketing", granted: data.marketingConsent, consent_text: MARKETING_TEXT[data.lang], language: data.lang },
    ]),
    supabaseAdmin.from("follow_up_tasks").insert({ lead_id: id, title: `Contact new lead ${reference}`, due_at: followUpAt }),
    supabaseAdmin.from("notifications").insert({
      type: "new_quotation_request",
      title: `New quotation request ${reference}`,
      body: `${data.companyName} - ${data.devices} devices, ${data.branches} branches`,
      payload: { lead_id: id, reference },
    }),
  ]);
  for (const r of related) if (r.error) console.error("lead related insert failed", r.error);

  if (!data.trap) {
    const result = await notifyOwner(
      {
        subject: `New quotation request ${reference}`,
        text: [
          `Reference: ${reference}`,
          `Company: ${data.companyName}`,
          `Industry: ${data.industry} | City: ${data.city}`,
          `Branches: ${data.branches} | Employees: ${data.employees} | Devices: ${data.devices}`,
          `Services: ${data.services.join(", ")}`,
          `Recommended package: ${recommended}`,
          `Contact: ${data.contactPerson} (${data.jobTitle})`,
          `Mobile: ${data.phone}`,
          `Email: ${data.email}`,
          `Preferred time: ${data.preferredContactTime}`,
          "",
          data.painPoints,
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `lead-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
  }
  return { ok: true, reference, recommendedPlan: recommended };
}

export async function saveContactMessage(data: ContactMessageInput): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("contact_messages").insert({
    id,
    name: data.name,
    email: data.email,
    phone: data.phone || null,
    subject: data.subject || null,
    message: data.message,
    language: data.lang,
  });
  if (error) {
    console.error("contact insert failed", error);
    return { ok: false };
  }
  const consent = await supabaseAdmin.from("consent_records").insert({
    contact_message_id: id,
    consent_type: "privacy",
    granted: true,
    consent_text: PRIVACY_TEXT[data.lang],
    language: data.lang,
  });
  if (consent.error) console.error("contact consent insert failed", consent.error);
  if (data.trap) return { ok: true };
  const result = await notifyOwner(
    {
      subject: "New contact form message",
      text: `Name: ${data.name}\nEmail: ${data.email}\nMobile: ${data.phone}\nSubject: ${data.subject}\n\n${data.message}`,
      replyTo: data.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
