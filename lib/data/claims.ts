// All promotional claims, warranties, and numeric counters remain OFF/null
// until written confirmation and supporting proof are provided by the client.
export const CLAIMS = {
  // [CONFIRM WITH CLIENT] Warranty period & written terms
  warrantyYears: null as number | null,
  warrantyTermsConfirmed: false,
  warrantyTerms: null as string | null,
  // [CONFIRM WITH CLIENT] Verified business figures — null keeps them hidden on the live site
  installationCount: null as number | null,
  rating: null as number | null,
  reviewCount: null as number | null,
  yearsInBusiness: null as number | null,
} as const;

export function getWarrantyLabel(): string | null {
  if (CLAIMS.warrantyYears === null || !CLAIMS.warrantyTermsConfirmed) {
    return null;
  }
  return `${CLAIMS.warrantyYears}-Year Warranty`;
}
