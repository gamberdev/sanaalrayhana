CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TABLE public.business_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  singleton boolean NOT NULL DEFAULT true UNIQUE CHECK (singleton),
  legal_name_ar text NOT NULL,
  name_en text NOT NULL,
  registration_number text,
  registration_label_confirmed boolean NOT NULL DEFAULT false,
  address_ar text, address_en text,
  city_ar text, city_en text,
  postal_code text,
  phone text,
  whatsapp text,
  whatsapp_verified boolean NOT NULL DEFAULT false,
  email text,
  working_hours_ar text, working_hours_en text,
  vat_registered boolean NOT NULL DEFAULT false,
  vat_number text,
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.business_settings TO anon, authenticated;
GRANT ALL ON public.business_settings TO service_role;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read business settings" ON public.business_settings FOR SELECT TO anon, authenticated USING (true);
CREATE TRIGGER business_settings_updated BEFORE UPDATE ON public.business_settings FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name_ar text NOT NULL, name_en text NOT NULL,
  description_ar text NOT NULL DEFAULT '', description_en text NOT NULL DEFAULT '',
  device_limit integer, branch_limit integer,
  remote_hours_per_month integer,
  visits_ar text, visits_en text,
  response_target_ar text, response_target_en text,
  is_active boolean NOT NULL DEFAULT true,
  is_featured boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  allow_direct_purchase boolean NOT NULL DEFAULT false,
  require_quotation boolean NOT NULL DEFAULT true,
  annual_discount_active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.plans TO anon, authenticated;
GRANT ALL ON public.plans TO service_role;
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read active plans" ON public.plans FOR SELECT TO anon, authenticated USING (is_active);
CREATE TRIGGER plans_updated BEFORE UPDATE ON public.plans FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.plan_features (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid NOT NULL REFERENCES public.plans(id) ON DELETE CASCADE,
  text_ar text NOT NULL, text_en text NOT NULL,
  is_included boolean NOT NULL DEFAULT true,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX plan_features_plan_id_idx ON public.plan_features (plan_id, display_order);
GRANT SELECT ON public.plan_features TO anon, authenticated;
GRANT ALL ON public.plan_features TO service_role;
ALTER TABLE public.plan_features ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read features of active plans" ON public.plan_features FOR SELECT TO anon, authenticated
  USING (plan_id IN (SELECT id FROM public.plans WHERE is_active));

CREATE TABLE public.plan_prices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid NOT NULL REFERENCES public.plans(id) ON DELETE CASCADE,
  billing_period text NOT NULL CHECK (billing_period IN ('monthly','annual')),
  amount_minor integer NOT NULL CHECK (amount_minor >= 0),
  currency text NOT NULL DEFAULT 'SAR',
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (plan_id, billing_period)
);
GRANT SELECT ON public.plan_prices TO anon, authenticated;
GRANT ALL ON public.plan_prices TO service_role;
ALTER TABLE public.plan_prices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read active prices" ON public.plan_prices FOR SELECT TO anon, authenticated
  USING (is_active AND plan_id IN (SELECT id FROM public.plans WHERE is_active));
CREATE TRIGGER plan_prices_updated BEFORE UPDATE ON public.plan_prices FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.verification_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  method text NOT NULL CHECK (method IN ('dns_txt','meta_tag','root_file')),
  status text NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started','awaiting_code','dns_pending','code_published','submitted','under_review','approved','rejected','expired')),
  txt_host text, txt_value text, ttl_instruction text,
  meta_name text, meta_content text,
  file_name text, file_content text,
  is_published boolean NOT NULL DEFAULT false,
  application_reference text, application_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.verification_records TO anon, authenticated;
GRANT ALL ON public.verification_records TO service_role;
ALTER TABLE public.verification_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read published meta tag" ON public.verification_records FOR SELECT TO anon, authenticated
  USING (is_published AND method = 'meta_tag');
CREATE TRIGGER verification_records_updated BEFORE UPDATE ON public.verification_records FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.verification_certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','expired')),
  certificate_number text,
  show_certificate_number boolean NOT NULL DEFAULT false,
  certificate_url text,
  issue_date date, expiry_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.verification_certificates TO anon, authenticated;
GRANT ALL ON public.verification_certificates TO service_role;
ALTER TABLE public.verification_certificates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read approved certificates" ON public.verification_certificates FOR SELECT TO anon, authenticated
  USING (status = 'approved' AND certificate_url IS NOT NULL);
CREATE TRIGGER verification_certificates_updated BEFORE UPDATE ON public.verification_certificates FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  company_name text NOT NULL,
  industry text, city text,
  branches integer, employees integer, devices integer,
  requested_services text[] NOT NULL DEFAULT '{}',
  other_requirements text,
  contact_person text NOT NULL,
  job_title text,
  phone text NOT NULL,
  email text NOT NULL,
  preferred_contact_time text,
  pain_points text,
  recommended_plan_slug text,
  stage text NOT NULL DEFAULT 'new' CHECK (stage IN ('new','contacted','needs_assessment','quote_prepared','quote_sent','negotiation','won','lost','deferred')),
  source text NOT NULL DEFAULT 'website_quote_form',
  language text NOT NULL DEFAULT 'ar',
  assigned_to uuid,
  estimated_monthly_revenue_minor integer,
  last_contact_at timestamptz, next_follow_up_at timestamptz,
  notes text, win_reason text, loss_reason text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX leads_stage_created_idx ON public.leads (stage, created_at DESC);
CREATE INDEX leads_assigned_to_idx ON public.leads (assigned_to);
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER leads_updated BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, email text NOT NULL, phone text,
  subject text, message text NOT NULL,
  language text NOT NULL DEFAULT 'ar',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.follow_up_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  title text NOT NULL,
  due_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','done','cancelled')),
  assigned_to uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX follow_up_tasks_lead_id_idx ON public.follow_up_tasks (lead_id);
CREATE INDEX follow_up_tasks_status_due_idx ON public.follow_up_tasks (status, due_at);
GRANT ALL ON public.follow_up_tasks TO service_role;
ALTER TABLE public.follow_up_tasks ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER follow_up_tasks_updated BEFORE UPDATE ON public.follow_up_tasks FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.consent_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES public.leads(id) ON DELETE CASCADE,
  contact_message_id uuid REFERENCES public.contact_messages(id) ON DELETE CASCADE,
  consent_type text NOT NULL CHECK (consent_type IN ('privacy','marketing')),
  granted boolean NOT NULL,
  consent_text text NOT NULL,
  language text NOT NULL DEFAULT 'ar',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX consent_records_lead_id_idx ON public.consent_records (lead_id);
CREATE INDEX consent_records_contact_message_id_idx ON public.consent_records (contact_message_id);
GRANT ALL ON public.consent_records TO service_role;
ALTER TABLE public.consent_records ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL,
  title text NOT NULL,
  body text,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  recipient_user_id uuid,
  read_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX notifications_recipient_created_idx ON public.notifications (recipient_user_id, created_at DESC);
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

INSERT INTO public.business_settings (legal_name_ar, name_en, registration_number, city_ar, city_en)
VALUES ('مؤسسة سنا الريحانة', 'Sana Alrayhana', '7051197544', 'المنطقة الشرقية', 'Eastern Province');

INSERT INTO public.plans (id, slug, name_ar, name_en, description_ar, description_en, device_limit, branch_limit, remote_hours_per_month, visits_ar, visits_en, response_target_ar, response_target_en, is_featured, display_order) VALUES
('10000000-0000-0000-0000-000000000001','starter','البداية','Starter','للمنشآت الصغيرة التي تحتاج دعماً تقنياً أساسياً.','For small businesses that need essential IT support.',5,1,2,'زيارة مجدولة كل 3 أشهر','One scheduled visit every 3 months','يوم عمل واحد','One business day',false,1),
('10000000-0000-0000-0000-000000000002','business','الأعمال','Business','للمنشآت النامية التي تعتمد على أجهزتها يومياً.','For growing businesses that rely on their devices every day.',15,1,6,'زيارتان مجدولتان شهرياً','2 scheduled visits per month','4 ساعات عمل','4 business hours',true,2),
('10000000-0000-0000-0000-000000000003','managed','الإدارة التقنية','Managed','إدارة تقنية متكاملة مع تقارير إدارية شهرية.','Full IT management with monthly management reporting.',30,1,12,'4 زيارات مجدولة شهرياً','4 scheduled visits per month','ساعتا عمل','2 business hours',false,3),
('10000000-0000-0000-0000-000000000004','custom','الحلول المخصصة','Custom','للمنشآت متعددة الفروع والاحتياجات الخاصة.','For multi-branch businesses and special requirements.',NULL,NULL,NULL,'عدد زيارات مخصص','Customized visit frequency',NULL,NULL,false,4);

INSERT INTO public.plan_prices (plan_id, billing_period, amount_minor) VALUES
('10000000-0000-0000-0000-000000000001','monthly',49900),
('10000000-0000-0000-0000-000000000002','monthly',129900),
('10000000-0000-0000-0000-000000000003','monthly',249900);

INSERT INTO public.plan_features (plan_id, text_ar, text_en, display_order) VALUES
('10000000-0000-0000-0000-000000000001','حتى 5 أجهزة','Up to 5 devices',1),
('10000000-0000-0000-0000-000000000001','ساعتا دعم عن بُعد شهرياً','2 remote support hours per month',2),
('10000000-0000-0000-0000-000000000001','زيارة مجدولة كل 3 أشهر','One scheduled visit every 3 months',3),
('10000000-0000-0000-0000-000000000001','إدارة التذاكر التقنية','Technical ticket management',4),
('10000000-0000-0000-0000-000000000001','تقرير خدمة أساسي','Basic service report',5),
('10000000-0000-0000-0000-000000000001','هدف الاستجابة الأولى: يوم عمل واحد','First response target: one business day',6),
('10000000-0000-0000-0000-000000000002','حتى 15 جهازاً','Up to 15 devices',1),
('10000000-0000-0000-0000-000000000002','6 ساعات دعم عن بُعد شهرياً','6 remote support hours per month',2),
('10000000-0000-0000-0000-000000000002','زيارتان مجدولتان شهرياً','2 scheduled visits per month',3),
('10000000-0000-0000-0000-000000000002','صيانة وقائية','Preventive maintenance',4),
('10000000-0000-0000-0000-000000000002','التنسيق مع الموردين','Vendor coordination',5),
('10000000-0000-0000-0000-000000000002','تقرير شهري','Monthly report',6),
('10000000-0000-0000-0000-000000000002','هدف الاستجابة الأولى: 4 ساعات عمل','First response target: 4 business hours',7),
('10000000-0000-0000-0000-000000000003','حتى 30 جهازاً','Up to 30 devices',1),
('10000000-0000-0000-0000-000000000003','12 ساعة دعم عن بُعد شهرياً','12 remote support hours per month',2),
('10000000-0000-0000-0000-000000000003','4 زيارات مجدولة شهرياً','4 scheduled visits per month',3),
('10000000-0000-0000-0000-000000000003','جرد الأصول التقنية','Asset inventory',4),
('10000000-0000-0000-0000-000000000003','التنسيق مع الموردين','Vendor coordination',5),
('10000000-0000-0000-0000-000000000003','متابعة الاشتراكات','Subscription tracking',6),
('10000000-0000-0000-0000-000000000003','تقرير إداري شهري','Monthly management report',7),
('10000000-0000-0000-0000-000000000003','هدف الاستجابة الأولى: ساعتا عمل','First response target: 2 business hours',8),
('10000000-0000-0000-0000-000000000004','فروع متعددة','Multiple branches',1),
('10000000-0000-0000-0000-000000000004','حدود أجهزة مخصصة','Customized device limits',2),
('10000000-0000-0000-0000-000000000004','ساعات خدمة مخصصة','Customized service hours',3),
('10000000-0000-0000-0000-000000000004','عدد زيارات مخصص','Customized visit frequency',4),
('10000000-0000-0000-0000-000000000004','اتفاقية خدمة مخصصة','Customized service agreement',5);