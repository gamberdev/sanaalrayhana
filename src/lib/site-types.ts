export type PlanDTO = {
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  deviceLimit: number | null;
  branchLimit: number | null;
  displayOrder: number;
  isFeatured: boolean;
  monthlyPriceMinor: number | null;
  features: { ar: string; en: string }[];
};

export type SiteConfig = {
  business: {
    legalNameAr: string;
    nameEn: string;
    registrationNumber: string | null;
    registrationLabelConfirmed: boolean;
    addressAr: string | null;
    addressEn: string | null;
    cityAr: string | null;
    cityEn: string | null;
    phone: string | null;
    /** Only set when the number is configured and verified. */
    whatsapp: string | null;
    email: string | null;
    workingHoursAr: string | null;
    workingHoursEn: string | null;
  };
  plans: PlanDTO[];
  /** Only set once official approval has been recorded. */
  certificate: { url: string; number: string | null; expired: boolean } | null;
  metaTag: { name: string; content: string } | null;
};

export const FALLBACK_SITE_CONFIG: SiteConfig = {
  business: {
    legalNameAr: "مؤسسة سنا الريحانة",
    nameEn: "Sana Alrayhana",
    registrationNumber: "7051197544",
    registrationLabelConfirmed: false,
    addressAr: null,
    addressEn: null,
    cityAr: null,
    cityEn: null,
    phone: null,
    whatsapp: null,
    email: null,
    workingHoursAr: null,
    workingHoursEn: null,
  },
  plans: [],
  certificate: null,
  metaTag: null,
};
