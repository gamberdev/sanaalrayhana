import { z } from "zod";

const phone = z.string().trim().regex(/^[+0-9\s-]{8,20}$/);
const count = z.number().int().min(0).max(100000);

export const quoteRequestSchema = z.object({
  lang: z.enum(["ar", "en"]),
  companyName: z.string().trim().min(2).max(200),
  industry: z.string().trim().max(100),
  city: z.string().trim().max(100),
  branches: count.min(1),
  employees: count,
  devices: count.min(1),
  services: z.array(z.string().max(60)).min(1).max(10),
  otherRequirements: z.string().trim().max(1000),
  contactPerson: z.string().trim().min(2).max(150),
  jobTitle: z.string().trim().max(150),
  phone,
  email: z.string().trim().email().max(255),
  preferredContactTime: z.string().trim().max(150),
  painPoints: z.string().trim().max(2000),
  privacyConsent: z.literal(true),
  marketingConsent: z.boolean(),
  trap: z.string().max(200),
});
export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

export const contactMessageSchema = z.object({
  lang: z.enum(["ar", "en"]),
  name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(255),
  phone: z.union([phone, z.literal("")]),
  subject: z.string().trim().max(200),
  message: z.string().trim().min(5).max(3000),
  privacyConsent: z.literal(true),
  trap: z.string().max(200),
});
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
