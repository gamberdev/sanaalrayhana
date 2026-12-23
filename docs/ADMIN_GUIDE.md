# Sana Alrayhana: administrator guide (Phase 1)

## Where things are stored
- Quotation requests: `leads` (with `follow_up_tasks`, `consent_records`, `notifications`).
- Contact messages: `contact_messages`.
- Business details shown on the site: `business_settings` (one row).
- Packages and prices: `plans`, `plan_features`, `plan_prices` (amounts in halalas: 49900 = SAR 499).
- Verification: `verification_records`, `verification_certificates`.
Open them in Lovable under More > Database. An admin dashboard for editing them arrives in Phase 2.

## Things that stay hidden until you configure them
- WhatsApp button: set `whatsapp` and `whatsapp_verified = true` in `business_settings`.
- Phone, email, address, working hours: shown once filled in.
- "Commercial registration" label: the number shows as "Registration no." until `registration_label_confirmed = true`.
- E-commerce verification link: shown only when a `verification_certificates` row has `status = 'approved'` and a `certificate_url`.

## Connecting sanaalrayhana.sa
1. Publish the project, then open Project Settings > Domains and add `sanaalrayhana.sa` and `www.sanaalrayhana.sa`.
2. Lovable shows the exact DNS records to add. Enter exactly those values at your DNS provider. Do not use values from anywhere else.
3. Do not edit or delete existing MX, SPF, DKIM, DMARC or other unrelated records, so email keeps working.
4. HTTPS is issued automatically once DNS resolves. Set the primary domain so the other one redirects to it.
5. Later phases: add the payment return and notification URLs and the sign-in redirect URLs on the final domain.

## Saudi Business Center e-commerce verification
1. Confirm the legal name and registration number in `business_settings`.
2. Confirm the domain is connected and opens over HTTPS.
3. Sign in at https://business.sa and start the e-commerce verification request.
4. Take the verification method and exact values from the official portal. Never invent a value.
5. Record them in `verification_records`:
   - DNS TXT: `method = 'dns_txt'`, `txt_host`, `txt_value`, `ttl_instruction`. Then add that TXT record at your DNS provider yourself; the website cannot change DNS. Add it alongside existing records and do not remove it after approval.
   - Meta tag: `method = 'meta_tag'`, `meta_name`, `meta_content`, `is_published = true`. The tag is then rendered in the page head.
   - Root file: not available yet (planned with the admin dashboard).
6. Complete the request in the official portal.
7. After approval, add a `verification_certificates` row with `status = 'approved'`, `certificate_url`, and optionally the number and dates.
A TXT record being visible is not government approval. Only the issued certificate is.

## Phase 1 test checklist
- Arabic pages read right-to-left; `/en/...` pages read left-to-right.
- Language switch keeps you on the same page.
- Quotation request: all four steps, reference number shown, row appears in `leads`.
- Contact form: row appears in `contact_messages`.
- Packages show 499 / 1,299 / 2,499 SAR and "By quotation".
- No WhatsApp button and no verification badge before they are configured.
