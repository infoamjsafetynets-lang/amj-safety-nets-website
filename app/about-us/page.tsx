import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `About ${SITE.name} | ${SITE.city}`,
  description: `Meet proprietor ${SITE.proprietor} and learn how ${SITE.name} measures and fits balcony safety nets and SS316 invisible grills in ${SITE.city}.`,
  path: "/about-us",
  keywords: [
    "about amj safety net",
    "kambala prasad safety nets hyderabad",
    "balcony safety netting hyderabad",
  ],
});

export default function AboutPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "About Us", url: `${SITE.url}/about-us` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "About Us", href: "/about-us" }]} />

      {/* Header Band */}
      <section className="py-16 md:py-22 bg-[#0B4F6C] text-white text-center border-b border-[#07384D]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            About {SITE.name}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold mb-5 tracking-tight">
            Practical Balcony &amp; Window Protection in {SITE.city}
          </h1>
          <p className="text-lg text-[#E8F3F6] max-w-2xl mx-auto leading-relaxed">
            Founded and operated by proprietor <strong>{SITE.proprietor}</strong>, {SITE.name} focuses on straightforward site measurements, durable polymers, and SS316 cable installations across {SITE.serviceRegion}.
          </p>
        </div>
      </section>

      {/* Practice & Hardware Approach */}
      <section className="py-16 md:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-[#E8F3F6] aspect-[4/3] border border-gray-200 shadow-lg relative">
              <Image
                src="/images/amj-installation-team-hyderabad-2.webp"
                alt="Technician inspecting balcony perimeter anchor alignment and cord tension"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover object-[50%_22%]"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] border border-[#0B4F6C]/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full">
                Proprietor &amp; Field Approach
              </span>
              <h2 className="font-heading text-3xl font-extrabold text-[#1F2933] leading-tight tracking-tight">
                Clear Samples, Structural Anchors &amp; Honest Estimates
              </h2>
              <p className="text-[#4B5563] leading-relaxed">
                Apartments and independent homes across {SITE.city}, {SITE.state} face strong afternoon sun, seasonal monsoon gusts, and varied balcony designs. Rather than relying on generic rough quotes, {SITE.proprietor} coordinates physical site visits so each opening is measured in person.
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                During your home survey, we carry transparent nylon monofilament coils, UV-treated HDPE netting samples, and nylon-coated SS316 stainless wire samples. You can compare visibility against your own balcony daylight before confirming any installation.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { title: "Proprietor", sub: SITE.proprietor },
                  { title: "Location", sub: SITE.serviceRegion },
                  { title: "12 Service Lines", sub: "Nets, grills & utility" },
                  { title: "On-Site Check", sub: "Before quoting" },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="bg-[#FAFAFA] rounded-xl p-3.5 text-center border border-gray-200/85"
                  >
                    <p className="text-sm font-extrabold text-[#0B4F6C]">{card.title}</p>
                    <p className="text-xs text-[#4B5563] mt-0.5">{card.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Site Commitments */}
      <section className="py-16 bg-[#FAFAFA] border-t border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] border border-[#0B4F6C]/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              Work Standards
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Three Principles We Follow on Every Visit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Neat Exterior Appearance",
                desc: "Slim SS316 wires and low-glare netting stay discreet inside balcony boundaries so residential facades remain uncluttered.",
              },
              {
                num: "02",
                title: "Load-Bearing Fixings",
                desc: "We check concrete beams, parapet masonry, and window frames before drilling so anchors hold firmly without damaging hollow tiles.",
              },
              {
                num: "03",
                title: "Written Dimension Breakdown",
                desc: "Every estimate lists measured spans, chosen material thickness, and hardware scope clearly prior to starting work.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-white rounded-2xl p-6 border border-gray-200/85 shadow-xs hover:border-[#0B4F6C]/40 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B4F6C] text-white font-extrabold text-sm mb-4">
                  {item.num}
                </span>
                <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">{item.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 flex flex-wrap justify-center gap-6">
            <Link href="/areas" className="text-sm font-bold text-[#0B4F6C] hover:underline">
              Explore {SITE.city} service areas →
            </Link>
            <Link href="/contact" className="text-sm font-bold text-[#0B4F6C] hover:underline">
              Contact {SITE.proprietor} →
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title={`Speak Directly with ${SITE.name}`}
        subtitle={`Call ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay} to arrange a home survey in ${SITE.city}.`}
      />
    </>
  );
}
