import type { Metadata } from "next";
import { SITE } from "./data/site";

type MetaParams = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noindex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path = "",
  keywords = [],
  noindex = false,
}: MetaParams): Metadata {
  const canonicalUrl = `${SITE.url}${path}`;
  const pageTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  return {
    title: pageTitle,
    description,
    keywords: [
      ...keywords,
      "amj safety net hyderabad",
      "balcony netting hyderabad",
      "ss316 grills telangana",
    ],
    authors: [{ name: SITE.name }],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: pageTitle,
      description,
      url: canonicalUrl,
      siteName: SITE.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE.url}/images/amj-og-image.png`,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [`${SITE.url}/images/amj-og-image.png`],
    },
    robots: {
      index: !noindex,
      follow: true,
      googleBot: { index: !noindex, follow: true },
    },
  };
}
