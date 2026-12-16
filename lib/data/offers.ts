// [CONFIRM WITH CLIENT] Promotional offers remain disabled until client provides written terms & end date.
export const OFFER = {
  title: "",
  subtitle: "",
  discountPercent: 0,
  terms: "",
  startDate: null as string | null,
  endDate: null as string | null,
  active: false,
} as const;

export function isOfferActive(now: Date = new Date()): boolean {
  if (!OFFER.active) return false;

  if (OFFER.startDate) {
    const start = new Date(OFFER.startDate);
    if (!Number.isNaN(start.getTime()) && now < start) {
      return false;
    }
  }

  if (OFFER.endDate) {
    const end = new Date(OFFER.endDate);
    if (!Number.isNaN(end.getTime()) && now > end) {
      return false;
    }
  }

  return true;
}

export function getOfferEndDateDisplay(): string | null {
  if (!OFFER.endDate) return null;
  const parsed = new Date(OFFER.endDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
