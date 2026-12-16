import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AREA_COMBOS, findAreaCombo, isComboIndexable, type PriorityAreaKey } from "@/lib/data/area-combos";
import { SITE, buildWhatsAppUrl } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";

type RouteParams = Promise<{ area: string; service: string }>;

export function generateStaticParams() {
  return AREA_COMBOS.map((item) => ({
    area: item.areaKey,
    service: item.serviceSlug,
  }));
}

export async function generateMetadata({ params }: { params: RouteParams }): Promise<Metadata> {
  const { area, service } = await params;
  const combo = findAreaCombo(area, service);
  if (!combo) return {};

  const indexable = isComboIndexable(combo.areaKey as PriorityAreaKey);
  return buildMetadata({
    title: combo.metaTitle,
    description: combo.metaDescription,
    path: `/areas/${combo.areaKey}/${combo.serviceSlug}`,
    noindex: !indexable,
    keywords: [
      `${combo.serviceTitle.toLowerCase()} ${combo.areaName.toLowerCase()}`,
      `${combo.areaName.toLowerCase()} safety nets`,
      SITE.name.toLowerCase(),
    ],
  });
}

export default async function AreaServiceComboPage({ params }: { params: RouteParams }) {
  const { area, service } = await params;
  const combo = findAreaCombo(area, service);
  if (!combo) notFound();

  const pageUrl = `${SITE.url}/areas/${combo.areaKey}/${combo.serviceSlug}`;
  const faqItems = combo.faqs.map((f) => ({ question: f.question, answer: f.answer }));
  const ldSchemas = [
    generateBreadcrumbSchema([
      { name: "Home", url: SITE.url },
      { name: "Areas", url: `${SITE.url}/areas` },
      { name: combo.areaName, url: `${SITE.url}${combo.areaRoute}` },
      { name: combo.serviceTitle, url: pageUrl },
    ]),
    generateServiceSchema(
      `${combo.serviceTitle} in ${combo.areaName}`,
      pageUrl,
      combo.lead
    ),
    generateFAQSchema(faqItems),
  ];

  const siblingServices = AREA_COMBOS.filter(
    (entry) => entry.areaKey === combo.areaKey && entry.serviceSlug !== combo.serviceSlug
  );

  return (
    <>
      {ldSchemas.map((schemaNode, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaNode) }}
        />
      ))}

      <Breadcrumb
        items={[
          { name: "Areas", href: "/areas" },
          { name: combo.areaName, href: combo.areaRoute },
          { name: combo.serviceTitle, href: `/areas/${combo.areaKey}/${combo.serviceSlug}` },
        ]}
      />

      {/* Hero */}
      <section className="py-14 md:py-20 bg-[#0B4F6C] text-white border-b border-[#07384D]">
        <div className="max-w-5xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4">
            {combo.areaName} · {SITE.city}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight tracking-tight">
            {combo.h1}
          </h1>
          <p className="text-lg text-[#E8F3F6] max-w-3xl mb-8 leading-relaxed">
            {combo.lead}
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href={SITE.phoneHref}
              data-track-service={combo.serviceSlug}
              data-track-locality={combo.areaName}
              data-track-source="combo_hero"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-base transition-colors"
            >
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(`Hi ${SITE.name}, I need ${combo.serviceTitle} in ${combo.areaName}, ${SITE.city}.`)}
              target="_blank"
              rel="noopener noreferrer"
              data-track-service={combo.serviceSlug}
              data-track-locality={combo.areaName}
              data-track-source="combo_hero"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold text-base transition-colors"
            >
              WhatsApp Quote
            </a>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white text-[#0B4F6C] hover:bg-[#E8F3F6] font-bold text-base transition-colors"
            >
              Book Free Survey
            </Link>
          </div>
          <p className="mt-4 text-xs text-[#E8F3F6]/90">
            Alternate number:{" "}
            <a href={SITE.secondaryPhoneHref} className="underline font-bold text-white">
              {SITE.secondaryPhoneDisplay}
            </a>{" "}
            · Proprietor: {SITE.proprietor}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                {combo.scenarioHeading}
              </h2>
              <p className="text-[#4B5563] leading-relaxed">{combo.scenarioCopy}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/15">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B4F6C] mb-1">
                    Anchoring Rule
                  </p>
                  <p className="text-sm text-[#1F2933] leading-relaxed">{combo.substrateNote}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-gray-200">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B4F6C] mb-1">
                    Sample Selection
                  </p>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{combo.materialAdvice}</p>
                </div>
              </div>
            </div>

            <aside className="bg-[#FAFAFA] rounded-2xl p-6 border border-gray-200 space-y-4 h-fit">
              <h3 className="font-heading text-base font-extrabold text-[#1F2933]">
                {combo.areaName} Survey Checklist
              </h3>
              <ul className="space-y-2.5 text-sm text-[#4B5563] list-disc pl-4">
                {combo.checks.map((chk) => (
                  <li key={chk}>{chk}</li>
                ))}
              </ul>
              <div className="pt-3 border-t border-gray-200 space-y-2 text-xs font-bold">
                <Link href={`/${combo.serviceSlug}`} className="block text-[#0B4F6C] hover:underline">
                  Full {combo.serviceTitle} Details →
                </Link>
                <Link href={combo.areaRoute} className="block text-[#0B4F6C] hover:underline">
                  All {combo.areaName} Services →
                </Link>
              </div>
            </aside>
          </div>

          {/* Other Services in this Area */}
          <div className="pt-8 border-t border-gray-200">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933] mb-4">
              Other Options Available in {combo.areaName}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {siblingServices.map((sib) => (
                <Link
                  key={sib.serviceSlug}
                  href={`/areas/${sib.areaKey}/${sib.serviceSlug}`}
                  className="p-3.5 rounded-xl bg-[#FAFAFA] hover:bg-[#E8F3F6] border border-gray-200 hover:border-[#0B4F6C]/40 text-sm font-bold text-[#1F2933] hover:text-[#0B4F6C] transition-colors flex items-center justify-between"
                >
                  <span>{sib.serviceTitle}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQ items={faqItems} title={`${combo.serviceTitle} in ${combo.areaName} — FAQs`} />
      <CTABanner
        title={`Schedule ${combo.serviceTitle} Survey in ${combo.areaName}`}
        subtitle={`Call ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay} to inspect material samples at your ${combo.areaName} flat or villa.`}
      />
    </>
  );
}
