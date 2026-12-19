// [CONFIRM WITH CLIENT] Exact spelling on shop board & GBP: "AMJ Safety Net" vs "AMJ Safety Nets".
const ORIGIN_DEFAULT = "https://amjsafetynets.in";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || ORIGIN_DEFAULT).replace(/\/+$/, "");

export type ContactChannel = {
  digits: string;
  formatted: string;
  telUri: string;
  hasWhatsApp: boolean;
  caption: string;
};

const PHONE_PRIMARY: ContactChannel = {
  digits: "9989280951",
  formatted: "+91 99892 80951",
  telUri: "tel:+919989280951",
  hasWhatsApp: true,
  caption: "Primary Mobile & WhatsApp",
};

const PHONE_SECONDARY: ContactChannel = {
  digits: "9182193282",
  formatted: "+91 91821 93282",
  telUri: "tel:+919182193282",
  hasWhatsApp: false,
  caption: "Alternate Calling Number",
};

export const SITE = {
  name: "AMJ Safety Net",
  shortName: "AMJ",
  proprietor: "Kambala Prasad",
  founderConfirmed: false,
  phones: [PHONE_PRIMARY, PHONE_SECONDARY] as readonly ContactChannel[],
  phone: PHONE_PRIMARY.digits,
  phoneDisplay: PHONE_PRIMARY.formatted,
  phoneHref: PHONE_PRIMARY.telUri,
  secondaryPhone: PHONE_SECONDARY.digits,
  secondaryPhoneDisplay: PHONE_SECONDARY.formatted,
  secondaryPhoneHref: PHONE_SECONDARY.telUri,
  url: SITE_URL,
  SITE_URL,
  city: "Hyderabad",
  state: "Telangana",
  country: "IN",
  address: "Kharmanghat, Hyderabad, Telangana",
  serviceRegion: "Greater Hyderabad (~50 km from Kharmanghat)",
  streetAddress: null as string | null,
  postalCode: null as string | null,
  email: "info.amjsafetynets@gmail.com",
  emailHref: "mailto:info.amjsafetynets@gmail.com",
  whatsappBase: "https://wa.me/919989280951",
  whatsapp:
    "https://wa.me/919989280951?text=Hi%20AMJ%20Safety%20Net%2C%20please%20share%20details%20for%20a%20home%20measurement%20in%20Hyderabad.",
  hours: null as string | null,
  gstin: null as string | null,
  udyam: null as string | null,
  gbpUrl: null as string | null,
  description:
    "AMJ Safety Net fits balcony, child, pet, and pigeon safety nets as well as SS316 invisible grills across Hyderabad, Telangana.",
} as const;

export function buildWhatsAppUrl(note?: string): string {
  const body =
    note ??
    `Hi ${SITE.name}, I want to schedule a measurement visit in ${SITE.city}.`;
  return `${SITE.whatsappBase}?text=${encodeURIComponent(body)}`;
}
