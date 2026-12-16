import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import { SITE, buildWhatsAppUrl } from "@/lib/data/site";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import { generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema } from "@/lib/schema";

type ZonePageProps = {
  area: string;
  slug: string;
  heroEyebrow?: string;
  heroHeading?: string;
  heroSub?: string;
  solutionsHeading?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  content: ReactNode;
  faqs: { question: string; answer: string }[];
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
};

function ZonePhotoPanel({ src, alt, position }: { src: string; alt: string; position: string }) {
  return (
    <div className="rounded-3xl overflow-hidden bg-white/5 aspect-[4/3] border border-white/15 shadow-xl relative">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
        fetchPriority="high"
        className={`object-cover ${position}`}
      />
    </div>
  );
}

export default function LocationPageTemplate({
  area,
  slug,
  heroEyebrow,
  heroHeading,
  heroSub,
  solutionsHeading,
  ctaTitle,
  ctaSubtitle,
  content,
  faqs,
  imageSrc,
  imageAlt,
  imagePosition = "object-center",
}: ZonePageProps) {
  const canonical = `${SITE.url}/${slug}`;
  const schemaBlocks = [
    generateBreadcrumbSchema([
      { name: "Home", url: SITE.url },
      { name: "Areas", url: `${SITE.url}/areas` },
      { name: area, url: canonical },
    ]),
    generateServiceSchema(
      `${area} Netting & Cable Grills`,
      canonical,
      heroSub ??
        `Custom-fitted polymer netting and SS316 wire barriers for ${area} residences.`
    ),
    generateFAQSchema(faqs),
  ];

  const badgeText = heroEyebrow ?? `${SITE.city} Neighborhood`;
  const headingText = heroHeading ?? `Balcony Netting & Grills in ${area}`;
  const subText =
    heroSub ??
    `Measured balcony netting, toddler and pet screens, bird netting, and SS316 wires across ${area}.`;

  return (
    <>
      {schemaBlocks.map((block, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}

      <Breadcrumb
        items={[
          { name: "Areas", href: "/areas" },
          { name: area, href: `/${slug}` },
        ]}
      />

      <section className="py-14 md:py-20 bg-[#0B4F6C] text-white relative overflow-hidden border-b border-[#07384D]">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                  {badgeText}
                </span>
                <span className="inline-block bg-white/15 text-white border border-white/25 text-xs font-semibold px-3.5 py-1.5 rounded-full">
                  Mobile Visit
                </span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 leading-tight tracking-tight">
                {headingText}
              </h1>
              <p className="text-lg md:text-xl text-[#E8F3F6] mb-8 leading-relaxed font-normal">
                {subText}
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
                <a
                  href={SITE.phoneHref}
                  data-track-locality={area}
                  data-track-source="area_hero"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-base rounded-xl shadow-md hover:scale-[1.02] transition-all"
                  aria-label={`Dial ${SITE.phoneDisplay}`}
                >
                  Dial {SITE.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(`Hi ${SITE.name}, please arrange a measurement visit in ${area}, ${SITE.city}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-locality={area}
                  data-track-source="area_hero"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold text-base rounded-xl shadow-md hover:scale-[1.02] transition-all"
                >
                  WhatsApp Desk
                </a>
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#0B4F6C] hover:bg-[#E8F3F6] font-bold text-base rounded-xl transition-all"
                >
                  Book Visit
                </Link>
              </div>
            </div>
            {Boolean(imageSrc) && (
              <ZonePhotoPanel
                src={imageSrc as string}
                alt={imageAlt ?? `Sample netting and wire view for ${area} apartments`}
                position={imagePosition}
              />
            )}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <article className="max-w-4xl mx-auto px-4 prose prose-gray prose-headings:font-heading prose-headings:font-extrabold prose-headings:text-[#1F2933] prose-h2:text-2xl prose-h3:text-xl max-w-none text-[#4B5563]">
          {content}
          <footer className="not-prose mt-10 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link href="/areas" className="text-[#0B4F6C] font-bold hover:underline">
              ← Back to {SITE.city} neighborhoods
            </Link>
            <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">
              Schedule visit in {area} →
            </Link>
          </footer>
        </article>
      </section>

      <section className="py-12 bg-[#FAFAFA] border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-heading text-xl font-bold text-[#1F2933] mb-6 text-center tracking-tight">
            {solutionsHeading ?? `Options Available in ${area}`}
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SERVICES.map((svc) => (
              <li key={svc.slug}>
                <Link
                  href={`/${svc.slug}`}
                  className="flex flex-col items-center justify-center p-3.5 bg-white rounded-xl border border-gray-200 hover:border-[#0B4F6C]/50 hover:bg-[#E8F3F6] transition-all text-center text-xs font-bold text-[#1F2933] hover:text-[#0B4F6C] shadow-xs h-full"
                >
                  {svc.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQ items={faqs} title={`${area} Local Questions`} />
      <CTABanner
        title={ctaTitle ?? `Request an On-Site Check in ${area}`}
        subtitle={
          ctaSubtitle ??
          `We bring sample netting coils and SS316 wires straight to ${area} homes for accurate quoting.`
        }
      />
    </>
  );
}
