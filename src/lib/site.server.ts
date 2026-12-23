import { createClient } from "@supabase/supabase-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";

import { FALLBACK_SITE_CONFIG, type SiteConfig } from "./site-types";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export async function fetchSiteConfig(): Promise<SiteConfig> {
  try {
    const db = publicClient();
    const [business, plans, cert, meta] = await Promise.all([
      // Not publicly readable: read on the server and return only the fields the site shows.
      supabaseAdmin
        .from("business_settings")
        .select(
          "legal_name_ar,name_en,registration_number,registration_label_confirmed,address_ar,address_en,city_ar,city_en,phone,whatsapp,whatsapp_verified,email,working_hours_ar,working_hours_en",
        )
        .limit(1)
        .maybeSingle(),
      db
        .from("plans")
        .select(
          "slug,name_ar,name_en,description_ar,description_en,device_limit,branch_limit,display_order,is_featured,plan_features(text_ar,text_en,is_included,display_order),plan_prices(billing_period,amount_minor)",
        )
        .order("display_order"),
      db
        .from("verification_certificates")
        .select("certificate_url,certificate_number,show_certificate_number,expiry_date")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      db.from("verification_records").select("meta_name,meta_content").limit(1).maybeSingle(),
    ]);
    if (business.error || plans.error) {
      console.error("site config read failed", business.error ?? plans.error);
      return FALLBACK_SITE_CONFIG;
    }
    const b = business.data;
    const today = new Date().toISOString().slice(0, 10);
    return {
      business: b
        ? {
            legalNameAr: b.legal_name_ar,
            nameEn: b.name_en,
            registrationNumber: b.registration_number,
            registrationLabelConfirmed: b.registration_label_confirmed,
            addressAr: b.address_ar,
            addressEn: b.address_en,
            cityAr: b.city_ar,
            cityEn: b.city_en,
            phone: b.phone,
            whatsapp: b.whatsapp && b.whatsapp_verified ? b.whatsapp : null,
            email: b.email,
            workingHoursAr: b.working_hours_ar,
            workingHoursEn: b.working_hours_en,
          }
        : FALLBACK_SITE_CONFIG.business,
      plans: (plans.data ?? []).map((p) => ({
        slug: p.slug,
        nameAr: p.name_ar,
        nameEn: p.name_en,
        descriptionAr: p.description_ar,
        descriptionEn: p.description_en,
        deviceLimit: p.device_limit,
        branchLimit: p.branch_limit,
        displayOrder: p.display_order,
        isFeatured: p.is_featured,
        monthlyPriceMinor: p.plan_prices.find((x) => x.billing_period === "monthly")?.amount_minor ?? null,
        features: p.plan_features
          .filter((f) => f.is_included)
          .sort((a, c) => a.display_order - c.display_order)
          .map((f) => ({ ar: f.text_ar, en: f.text_en })),
      })),
      certificate:
        cert.data && cert.data.certificate_url
          ? {
              url: cert.data.certificate_url,
              number: cert.data.show_certificate_number ? cert.data.certificate_number : null,
              expired: cert.data.expiry_date !== null && cert.data.expiry_date < today,
            }
          : null,
      metaTag:
        meta.data && meta.data.meta_name && meta.data.meta_content
          ? { name: meta.data.meta_name, content: meta.data.meta_content }
          : null,
    };
  } catch (error) {
    console.error("site config read failed", error);
    return FALLBACK_SITE_CONFIG;
  }
}
