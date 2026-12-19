import Link from "next/link";
import { LOCATIONS, SERVICES } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `${SITE.city} Coverage Zones | ${SITE.name}`,
  description: `Mobile site surveys and custom net or cable fitting across ${SITE.city}, ${SITE.state}. Reach ${SITE.proprietor} on ${SITE.phoneDisplay}.`,
  path: "/areas",
  keywords: [
    "amj safety net localities",
    "hyderabad netting coverage",
    "cable grills hyderabad zones",
  ],
});

export default function AreasHubPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Coverage", url: `${SITE.url}/areas` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Coverage Zones", href: "/areas" }]} />

      <section className="py-16 md:py-20 bg-[#0B4F6C] text-white text-center border-b border-[#07384D]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Mobile Measuring Crew
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold mb-5 tracking-tight">
            Where {SITE.name} Travels Around {SITE.city}
          </h1>
          <p className="text-lg text-[#E8F3F6] max-w-2xl mx-auto leading-relaxed">
            Our field installers dispatch from Kharmanghat across an approximate 50 km radius covering apartments and independent houses throughout {SITE.city}. Every locality below is a visiting service zone—not a storefront or branch.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-10">
            <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] border border-[#0B4F6C]/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              {LOCATIONS.length} Residential Neighborhoods
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Neighborhood Fitment Guides
            </h2>
            <p className="mt-2 text-[#4B5563] text-sm leading-relaxed">
              Open any locality card below to read how we match polymers or marine stainless cables to balconies and windows in that neighborhood.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((zone) => (
              <Link
                key={zone.slug}
                href={`/${zone.slug}`}
                className="group bg-[#FAFAFA] hover:bg-white rounded-2xl p-6 border border-gray-200/85 hover:border-[#0B4F6C]/45 shadow-2xs hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h3 className="font-heading text-lg font-extrabold text-[#1F2933] group-hover:text-[#0B4F6C] transition-colors">
                    {zone.area}
                  </h3>
                  <svg className="w-4 h-4 text-[#0B4F6C] shrink-0 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">{zone.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAFA] border-t border-gray-200/70">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-6 tracking-tight">
            {SERVICES.length} Services Installed Across Every Locality
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SERVICES.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="p-4 rounded-xl bg-white border border-gray-200/85 hover:border-[#0B4F6C]/45 text-sm font-bold text-[#1F2933] hover:text-[#0B4F6C] transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title={`Book Your Measurement Visit in ${SITE.city}`}
        subtitle={`Dial ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay} to confirm a slot in your neighborhood.`}
      />
    </>
  );
}
