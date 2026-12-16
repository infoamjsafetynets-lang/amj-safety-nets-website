import { SITE as ORG } from "./data/site";
import { AREAS_CONFIRMED, LOCATIONS } from "./constants";

const LD_CONTEXT = "https://schema.org";

export function generateLocalBusinessSchema() {
  const servedList: { "@type": string; name: string }[] = [
    { "@type": "City", name: ORG.city },
  ];

  if (AREAS_CONFIRMED) {
    for (const entry of LOCATIONS) {
      if (entry.confirmed) {
        servedList.push({
          "@type": "AdministrativeArea",
          name: `${entry.area}, ${ORG.city}`,
        });
      }
    }
  }

  const postalFields: { [prop: string]: string } = {
    "@type": "PostalAddress",
    addressCountry: ORG.country,
    addressRegion: ORG.state,
    addressLocality: ORG.city,
  };
  if (ORG.streetAddress) postalFields.streetAddress = ORG.streetAddress;
  if (ORG.postalCode) postalFields.postalCode = ORG.postalCode;

  return {
    "@context": LD_CONTEXT,
    "@type": "LocalBusiness",
    "@id": `${ORG.url}/#amj-local-business`,
    url: ORG.url,
    name: ORG.name,
    description: ORG.description,
    telephone: [ORG.phoneDisplay, ORG.secondaryPhoneDisplay],
    ...(ORG.email ? { email: ORG.email } : {}),
    logo: `${ORG.url}/images/logo/amj-logo-PLACEHOLDER.svg`,
    image: `${ORG.url}/images/amj-og-image.png`,
    address: postalFields,
    ...(ORG.founderConfirmed
      ? {
          founder: {
            "@type": "Person",
            name: ORG.proprietor,
          },
        }
      : {}),
    ...(ORG.hours ? { openingHours: ORG.hours } : {}),
    ...(ORG.gbpUrl ? { sameAs: [ORG.gbpUrl], hasMap: ORG.gbpUrl } : {}),
    areaServed: servedList,
  };
}

export function generateServiceSchema(
  serviceName: string,
  pageUrl: string,
  summary: string
) {
  return {
    "@context": LD_CONTEXT,
    "@type": "Service",
    name: serviceName,
    serviceType: serviceName,
    url: pageUrl,
    description: summary,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${ORG.url}/#amj-local-business`,
      name: ORG.name,
      url: ORG.url,
      telephone: [ORG.phoneDisplay, ORG.secondaryPhoneDisplay],
    },
    areaServed: [{ "@type": "City", name: ORG.city }],
  };
}

export function generateFAQSchema(entries: { question: string; answer: string }[]) {
  return {
    "@context": LD_CONTEXT,
    "@type": "FAQPage",
    mainEntity: entries.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(steps: { name: string; url: string }[]) {
  return {
    "@context": LD_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: steps.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: step.url,
    })),
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": LD_CONTEXT,
    "@type": "WebSite",
    url: ORG.url,
    name: ORG.name,
  };
}

export function generateBlogSchema(post: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) {
  const publisherObj = {
    "@type": "Organization",
    name: ORG.name,
    url: ORG.url,
  };

  return {
    "@context": LD_CONTEXT,
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url: post.url,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: publisherObj,
    publisher: publisherObj,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": post.url,
    },
  };
}
