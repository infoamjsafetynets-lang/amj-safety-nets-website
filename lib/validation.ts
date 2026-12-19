import { SERVICES, LOCATIONS } from "@/lib/constants";

export const INDIA_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const OTHER_LOCALITY_OPTION = "Other Hyderabad Locality";

export const ALLOWED_LOCALITIES: readonly string[] = [
  ...LOCATIONS.map((l) => l.area),
  OTHER_LOCALITY_OPTION,
];

export type LeadFieldKey = "name" | "phone" | "service" | "locality" | "apartment";

export interface LeadPayloadInput {
  name?: unknown;
  phone?: unknown;
  service?: unknown;
  locality?: unknown;
  apartment?: unknown;
  website?: unknown;
}

export interface ValidatedLeadData {
  name: string;
  phone: string;
  serviceSlug: string;
  serviceTitle: string;
  locality: string;
  apartment: string;
}

export interface LeadValidationResult {
  valid: boolean;
  honeypotTriggered: boolean;
  error?: string;
  fieldErrors: { [K in LeadFieldKey]?: string };
  data?: ValidatedLeadData;
}

export function validateLeadInput(input: LeadPayloadInput): LeadValidationResult {
  const trap = typeof input.website === "string" ? input.website.trim() : "";
  if (trap.length > 0) {
    return {
      valid: true,
      honeypotTriggered: true,
      fieldErrors: {},
    };
  }

  const errs: { [K in LeadFieldKey]?: string } = {};

  const customerName = typeof input.name === "string" ? input.name.trim() : "";
  if (customerName.length < 2) {
    errs.name = "Please type at least 2 characters for your full name.";
  } else if (customerName.length > 100) {
    errs.name = "Keep your name under 100 characters.";
  }

  const mobile = typeof input.phone === "string" ? input.phone.trim() : "";
  if (!INDIA_MOBILE_REGEX.test(mobile)) {
    errs.phone = "Enter an Indian 10-digit mobile number beginning with 6, 7, 8, or 9.";
  }

  const svcRaw = typeof input.service === "string" ? input.service.trim() : "";
  const matchedSvc = SERVICES.find((item) => item.slug === svcRaw || item.title === svcRaw);
  if (!matchedSvc) {
    errs.service = "Select one of our 12 safety net, grill, or utility service options.";
  }

  const areaRaw = typeof input.locality === "string" ? input.locality.trim() : "";
  const matchedArea = ALLOWED_LOCALITIES.find((entry) => entry === areaRaw);
  if (!matchedArea) {
    errs.locality = "Pick your Hyderabad neighborhood from the dropdown.";
  }

  const flatName = typeof input.apartment === "string" ? input.apartment.trim() : "";
  if (flatName.length > 120) {
    errs.apartment = "Keep apartment or street details under 120 characters.";
  }

  if (Object.keys(errs).length > 0 || !matchedSvc || !matchedArea) {
    return {
      valid: false,
      honeypotTriggered: false,
      error: "Correct the highlighted inputs before submitting.",
      fieldErrors: errs,
    };
  }

  return {
    valid: true,
    honeypotTriggered: false,
    fieldErrors: {},
    data: {
      name: customerName,
      phone: mobile,
      serviceSlug: matchedSvc.slug,
      serviceTitle: matchedSvc.title,
      locality: matchedArea,
      apartment: flatName,
    },
  };
}
