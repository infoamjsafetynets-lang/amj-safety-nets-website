import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/data/site";
import { getWarrantyLabel } from "@/lib/data/claims";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import { generateBreadcrumbSchema, generateServiceSchema, generateFAQSchema } from "@/lib/schema";

type ServiceLayoutProps = {
  title: string;
  slug: string;
  heroHeadline: string;
  heroSub: string;
  mainContent: ReactNode;
  faqs: { question: string; answer: string }[];
  relatedServices?: { title: string; slug: string }[];
  imagePath?: string;
  imageAlt?: string;
  imagePosition?: string;
};

function HeroVisual({
  src,
  alt,
  position,
}: {
  src: string;
  alt: string;
  position: string;
}) {
  return (
    <div className="rounded-3xl overflow-hidden aspect-[4/3] relative shadow-2xl border border-white/15">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className={`object-cover ${position}`}
        priority
        fetchPriority="high"
      />
    </div>
  );
}

export default function ServicePageTemplate({
  title,
  slug,
  heroHeadline,
  heroSub,
  mainContent,
  faqs,
  relatedServices = [],
  imagePath,
  imageAlt,
  imagePosition = "object-center",
}: ServiceLayoutProps) {
  const pageUrl = `${SITE.url}/${slug}`;
  const warrantyTxt = getWarrantyLabel();
  const offerActive = isOfferActive();
  const offerEnd = getOfferEndDateDisplay();
  const schemas = [
    generateBreadcrumbSchema([
      { name: "Home", url: SITE.url },
      { name: title, url: pageUrl },
    ]),
    generateServiceSchema(title, pageUrl, heroSub),
    generateFAQSchema(faqs),
  ];

  return (
    <>
      {schemas.map((item, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}

      <Breadcrumb items={[{ name: title, href: `/${slug}` }]} />

      <section className="py-14 md:py-20 bg-[#0B4F6C] text-white border-b border-[#07384D]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                  {SITE.city} Coverage
                </span>
                {Boolean(warrantyTxt) && (
                  <span className="inline-block bg-white/15 text-white border border-white/25 text-xs font-semibold px-3.5 py-1.5 rounded-full">
                    {warrantyTxt}
                  </span>
                )}
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 leading-tight tracking-tight">
                {heroHeadline}
              </h1>
              <p className="text-lg md:text-xl text-[#E8F3F6] mb-8 leading-relaxed">{heroSub}</p>
              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href={SITE.phoneHref}
                  data-track-service={slug}
                  data-track-source="service_hero"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-base md:text-lg rounded-xl shadow-md hover:scale-[1.02] transition-all"
                  aria-label={`Dial ${SITE.phoneDisplay}`}
                >
                  Dial {SITE.phoneDisplay}
                </a>
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-[#0B4F6C] hover:bg-[#E8F3F6] font-bold text-base md:text-lg rounded-xl transition-all"
                >
                  Book Home Survey
                </Link>
              </div>
              <p className="mt-4 text-xs text-[#E8F3F6]/90">
                Alternate call line:{" "}
                <a href={SITE.secondaryPhoneHref} data-track-service={slug} data-track-source="service_hero_secondary" className="underline font-bold text-white">
                  {SITE.secondaryPhoneDisplay}
                </a>{" "}
                ·{" "}
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" data-track-service={slug} data-track-source="service_hero_wa" className="underline font-bold text-white">
                  WhatsApp {SITE.phoneDisplay}
                </a>
              </p>
              {offerActive && (
                <div className="mt-4 inline-flex flex-wrap items-center gap-2 bg-[#F26B5B] text-[#1F2933] text-xs font-extrabold px-3.5 py-1.5 rounded-full">
                  <span>{OFFER.title}</span>
                  <span>{OFFER.subtitle}{offerEnd ? ` (until ${offerEnd})` : ""}</span>
                </div>
              )}
            </div>

            {Boolean(imagePath) && (
              <HeroVisual
                src={imagePath as string}
                alt={imageAlt || `${title} setup`}
                position={imagePosition}
              />
            )}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 prose prose-gray prose-headings:font-heading prose-headings:font-extrabold prose-headings:text-[#1F2933] prose-h2:text-2xl prose-h3:text-xl max-w-none text-[#4B5563]">
              {mainContent}
            </article>

            <aside className="space-y-6">
              {relatedServices.length > 0 && (
                <nav aria-label="Alternative options" className="bg-[#FAFAFA] rounded-2xl p-5 border border-gray-200/85">
                  <h3 className="font-heading font-bold text-[#1F2933] mb-3 text-sm uppercase tracking-wider">
                    Compare Related Options
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {relatedServices.map((rel) => (
                      <li key={rel.slug}>
                        <Link
                          href={`/${rel.slug}`}
                          className="flex items-center justify-between text-sm text-[#1F2933] hover:text-[#0B4F6C] font-medium transition-colors"
                        >
                          <span>{rel.title}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              <div className="bg-[#FAFAFA] rounded-2xl p-6 border border-gray-200 sticky top-24 shadow-xs">
                <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md mb-2">
                  Complimentary Visit
                </span>
                <h3 className="font-heading font-bold text-[#1F2933] text-lg mb-4">
                  Arrange Site Measuring
                </h3>
                <div className="space-y-3">
                  <a
                    href={SITE.phoneHref}
                    data-track-service={slug}
                    data-track-source="service_sidebar"
                    className="flex items-center gap-3 w-full px-4 py-3 bg-[#0B4F6C] hover:bg-[#07384D] text-white font-bold rounded-xl transition-all justify-center shadow-sm"
                  >
                    Dial {SITE.phoneDisplay}
                  </a>
                  <a
                    href={SITE.secondaryPhoneHref}
                    data-track-service={slug}
                    data-track-source="service_sidebar_secondary"
                    className="flex items-center gap-3 w-full px-4 py-2.5 bg-white border border-[#0B4F6C]/30 text-[#0B4F6C] hover:bg-[#E8F3F6] font-bold rounded-xl transition-colors justify-center text-sm"
                  >
                    Alt: {SITE.secondaryPhoneDisplay}
                  </a>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-service={slug}
                    data-track-source="service_sidebar"
                    className="flex items-center gap-3 w-full px-4 py-3 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold rounded-xl transition-colors justify-center shadow-xs"
                  >
                    WhatsApp Desk
                  </a>
                </div>
                <ul className="mt-4 space-y-2 border-t border-gray-200 pt-4 text-xs text-[#4B5563]">
                  <li>· Exact span &amp; drop dimensions</li>
                  <li>· Inspect mesh &amp; cable swatches</li>
                  <li>· Across {SITE.serviceRegion}</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FAQ items={faqs} title={`${title} — Homeowner FAQs`} />
      <CTABanner />
    </>
  );
}
