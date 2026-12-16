// Genuine AMJ Safety Net completed project archive.
// Entries stay empty and hidden until real site photos and written homeowner permission are obtained.

export type ProjectPhoto = {
  src: string;
  alt: string;
};

export type CompletedProject = {
  slug: string;
  title: string;
  service: string;
  serviceTitle: string;
  locality: string;
  localityRoute: string;
  // Populate apartmentName ONLY when written client & resident permission exists.
  apartmentName?: string;
  photos: readonly ProjectPhoto[];
  description: string;
  materials: readonly string[];
  date: string;
  permissionToPublish: boolean;
  // Populate customerQuote ONLY if genuinely supplied in writing.
  customerQuote?: string;
};

// [CONFIRM WITH CLIENT] Keep false and COMPLETED_PROJECTS empty until real AMJ photos + permission arrive.
export const HAS_VERIFIED_PROJECTS = false;

export const COMPLETED_PROJECTS: readonly CompletedProject[] = [];

export function getPublishableProjects(): CompletedProject[] {
  if (!HAS_VERIFIED_PROJECTS) return [];
  return COMPLETED_PROJECTS.filter((entry) => entry.permissionToPublish === true);
}

export function findPublishableProject(slug: string): CompletedProject | undefined {
  return getPublishableProjects().find((entry) => entry.slug === slug);
}
