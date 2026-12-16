import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ServiceCard from "@/components/ServiceCard";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";
import GoogleMap from "@/components/GoogleMap";
import CTABanner from "@/components/CTABanner";

const EstimateWidget = dynamic(() => import("@/components/EstimateWidget"), {
  loading: () => (
    <div
      className="min-h-[420px] rounded-2xl bg-white/70 border border-[#0B4F6C]/10 animate-pulse"
      aria-hidden="true"
    />
  ),
});

const FAQ = dynamic(() => import("@/components/FAQ"), {
  loading: () => (
    <div
      className="min-h-[360px] bg-white border-t border-gray-100 animate-pulse"
      aria-hidden="true"
    />
  ),
});
import { SERVICES, LOCATIONS, FAQS } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${SITE.name} | Safety Nets & Invisible Grills in ${SITE.city}`,
  description: `Balcony, child, pet & pigeon safety nets plus SS316 invisible grills in ${SITE.city}, ${SITE.state}. Free site survey: ${SITE.phoneDisplay}.`,
  alternates: { canonical: SITE.url },
};

const SERVICE_CARD_MEDIA: Record<string, { path: string; alt: string; pos?: string }> = {
  "balcony-safety-nets": {
    path: "/images/amj-balcony-safety-net-hyderabad-6.webp",
    alt: "Taut white balcony safety mesh fitted vertically across an apartment railing",
    pos: "object-[50%_26%]",
  },
  "children-safety-nets": {
    path: "/images/amj-children-safety-net-hyderabad-1.webp",
    alt: "Fine-grid child protection safety net fastened securely along a balcony parapet",
    pos: "object-[50%_22%]",
  },
  "pet-safety-nets": {
    path: "/images/amj-pet-safety-net-hyderabad-1.webp",
    alt: "Full-height braided polymer balcony netting enclosing open spaces for indoor pets",
    pos: "object-center",
  },
  "pigeon-safety-nets": {
    path: "/images/amj-pigeon-safety-net-hyderabad-1.webp",
    alt: "Low-visibility bird barrier mesh covering a utility balcony and AC condenser ledge",
    pos: "object-center",
  },
  "balcony-invisible-grills": {
    path: "/images/amj-balcony-invisible-grill-hyderabad-3.webp",
    alt: "Vertical SS316 marine steel cables anchored inside balcony aluminum tracks",
    pos: "object-center",
  },
  "window-invisible-grills": {
    path: "/images/amj-window-invisible-grill-hyderabad-1.webp",
    alt: "Slim nylon-coated SS316 window safety cables fitted beside sliding glass frames",
    pos: "object-[50%_26%]",
  },
  "duct-area-safety-nets": {
    path: "/images/amj-duct-safety-net-hyderabad-1.webp",
    alt: "Vertical apartment ventilation duct enclosed with continuous polymer mesh",
    pos: "object-[50%_26%]",
  },
  "monkey-safety-nets": {
    path: "/images/amj-monkey-safety-net-hyderabad-1.webp",
    alt: "Heavy braided HDPE monkey safety netting fastened tightly across a terrace",
    pos: "object-[50%_24%]",
  },
  "pigeon-bird-spikes": {
    path: "/images/amj-bird-spikes-hyderabad-1.webp",
    alt: "Blunt-tipped anti-bird spike strips installed along an exterior balcony sill",
    pos: "object-[50%_26%]",
  },
  "ceiling-cloth-hangers": {
    path: "/images/amj-cloth-hanger-hyderabad-2.webp",
    alt: "Pulley-operated stainless ceiling cloth drying rods above a clean balcony floor",
    pos: "object-center",
  },
  "sports-nets": {
    path: "/images/amj-sports-net-hyderabad-1.webp",
    alt: "Tall weather-stabilized boundary sports netting enclosing an outdoor play zone",
    pos: "object-center",
  },
  "cricket-practice-nets": {
    path: "/images/amj-cricket-practice-net-hyderabad-1.webp",
    alt: "Heavy knotted cricket practice net cage rigged cleanly along overhead guide cables",
    pos: "object-center",
  },
};

export default function HomePage() {
  const netServices = SERVICES.filter((s) => s.category === "Safety Nets");
  const grillServices = SERVICES.filter((s) => s.category === "Invisible Grills");
  const utilityAndSportsServices = SERVICES.filter((s) => s.category === "Bird & Utility");

  const faqItems = FAQS.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));
  const faqSchema = generateFAQSchema(faqItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Hero Showcase */}
      <HeroSlider />

      {/* 2. Key Practice Strip */}
      <div className="bg-[#E8F3F6] border-y border-[#0B4F6C]/15">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { heading: "On-Site Survey", detail: "In-person opening measurements" },
            { heading: SITE.city, detail: `${SITE.state} mobile visits` },
            { heading: "Nylon, HDPE & SS316", detail: "Compare samples at home" },
            { heading: "Direct Lines", detail: `${SITE.phoneDisplay} / ${SITE.secondaryPhoneDisplay}` },
          ].map((item) => (
            <div
              key={item.heading}
              className="bg-white rounded-xl px-4 py-3.5 border border-[#0B4F6C]/12 text-center shadow-2xs"
            >
              <p className="font-heading text-base md:text-lg font-extrabold text-[#0B4F6C] tracking-tight">
                {item.heading}
              </p>
              <p className="text-xs text-[#1F2933] font-medium mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Full Service Catalog Section (12 Services) */}
      <section id="services" className="py-16 md:py-22 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 space-y-14">
          <div className="space-y-6">
            <div className="max-w-3xl">
              <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] border border-[#0B4F6C]/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
                {SERVICES.length} Residential &amp; Utility Services
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1F2933] tracking-tight leading-tight">
                Safety Nets, Grills, Bird Spikes &amp; Hangers in {SITE.city}
              </h2>
              <p className="mt-3 text-[#4B5563] text-sm md:text-base leading-relaxed">
                From balcony protection nets and SS316 invisible grills to anti-bird spikes, pulley cloth hangers, duct netting, monkey enclosures, and rooftop sports cages—pick any service below or compare categories.
              </p>
            </div>

            {/* Quick-Jump Buttons for All 12 Services */}
            <div className="flex flex-wrap gap-2.5" aria-label="Quick service shortcuts">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAFAFA] hover:bg-[#0B4F6C] text-[#1F2933] hover:text-white border border-gray-200 hover:border-[#0B4F6C] text-xs font-bold transition-colors shadow-2xs"
                >
                  <span>{svc.title}</span>
                  <span aria-hidden="true" className="opacity-70">→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Group 1: Safety Nets (6 Services) */}
          <div id="safety-nets">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3 mb-7">
              <h3 className="font-heading text-xl md:text-2xl font-extrabold text-[#1F2933]">
                Safety Netting Installations
              </h3>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B4F6C] bg-[#E8F3F6] px-3 py-1 rounded-full">
                UV-Treated Nylon &amp; HDPE
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {netServices.map((s, idx) => {
                const media = SERVICE_CARD_MEDIA[s.slug];
                return (
                  <ServiceCard
                    key={s.slug}
                    title={s.title}
                    description={s.shortDesc}
                    slug={s.slug}
                    category={s.category}
                    featured={idx === 0}
                    imagePath={media?.path}
                    imageAlt={media?.alt}
                    imagePosition={media?.pos}
                  />
                );
              })}
            </div>
          </div>

          {/* Group 2: Invisible Grills (2 Services) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3 mb-7">
              <h3 className="font-heading text-xl md:text-2xl font-extrabold text-[#1F2933]">
                SS316 Invisible Grill Systems
              </h3>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1F2933] bg-[#F26B5B] px-3 py-1 rounded-full">
                Marine-Grade SS316 Wires
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {grillServices.map((s) => {
                const media = SERVICE_CARD_MEDIA[s.slug];
                return (
                  <ServiceCard
                    key={s.slug}
                    title={s.title}
                    description={s.shortDesc}
                    slug={s.slug}
                    category={s.category}
                    featured
                    imagePath={media?.path}
                    imageAlt={media?.alt}
                    imagePosition={media?.pos}
                  />
                );
              })}
            </div>
          </div>

          {/* Group 3: Bird Spikes, Cloth Hangers & Sports Nets (4 Services) */}
          <div id="bird-hangers-sports">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3 mb-7">
              <h3 className="font-heading text-xl md:text-2xl font-extrabold text-[#1F2933]">
                Bird Spikes, Cloth Hangers &amp; Sports Nets
              </h3>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B4F6C] bg-[#E8F3F6] px-3 py-1 rounded-full">
                Utility &amp; Ground Solutions
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {utilityAndSportsServices.map((s) => {
                const media = SERVICE_CARD_MEDIA[s.slug];
                return (
                  <ServiceCard
                    key={s.slug}
                    title={s.title}
                    description={s.shortDesc}
                    slug={s.slug}
                    category={s.category}
                    imagePath={media?.path}
                    imageAlt={media?.alt}
                    imagePosition={media?.pos}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive WhatsApp Estimate Widget */}
      <section className="py-12 md:py-16 bg-[#E8F3F6]/65 border-y border-[#0B4F6C]/10">
        <div className="max-w-4xl mx-auto px-4">
          <EstimateWidget />
        </div>
      </section>

      {/* 5. Four-Step Installation Process */}
      <WorkProcess />

      {/* 6. About AMJ Safety Net Snapshot */}
      <section className="py-16 md:py-22 bg-[#FAFAFA] border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg border border-gray-200">
              <Image
                src="/images/amj-installation-team-hyderabad-1.webp"
                alt="Technicians aligning perimeter tension cord along a residential apartment balcony"
                fill
                className="object-cover object-[50%_20%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] border border-[#0B4F6C]/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                About {SITE.name}
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1F2933] mb-5 leading-tight tracking-tight">
                Proprietor-Led Fitment Across {SITE.city}
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                Led by proprietor <strong>{SITE.proprietor}</strong>, {SITE.name} serves homeowners and apartment residents across {SITE.serviceRegion} with clean, measured safety net and invisible grill installations.
              </p>
              <p className="text-[#4B5563] leading-relaxed mb-7">
                Rather than guessing measurements over a call, we inspect railing geometry, tile surfaces, and concrete soffits on site so anchors sit solidly and exterior views stay neat.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { title: "Exact Dimensions", sub: "Measured per balcony span" },
                  { title: "Tidy Anchoring", sub: "Drilled into solid RCC beams" },
                  { title: "Physical Samples", sub: "Inspect mesh & wire firsthand" },
                  { title: "Direct Support", sub: `Speak directly with ${SITE.proprietor}` },
                ].map((card) => (
                  <div key={card.title} className="bg-white rounded-xl p-4 border border-gray-200/85 shadow-2xs">
                    <p className="text-sm font-extrabold text-[#0B4F6C]">{card.title}</p>
                    <p className="text-xs text-[#4B5563] mt-1">{card.sub}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0B4F6C] hover:bg-[#07384D] text-white font-bold rounded-xl shadow-sm transition-colors"
              >
                Learn About {SITE.name} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AMJ Fitment Standards */}
      <WhyChooseUs />

      {/* 8. Hardware & Balcony Views */}
      <section className="py-16 md:py-22 bg-white border-b border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] border border-[#0B4F6C]/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
                Reference Gallery
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1F2933] tracking-tight">
                Netting &amp; Invisible Grill Profiles
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E8F3F6] text-[#0B4F6C] font-bold text-sm rounded-xl hover:bg-[#0B4F6C] hover:text-white transition-colors self-start"
            >
              Browse All Photos →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { src: "/images/amj-balcony-safety-net-hyderabad-8.webp", tag: "Balcony Safety Nets", alt: "Daylight view of knotted white balcony safety mesh secured along railing", pos: "object-center" },
              { src: "/images/amj-balcony-invisible-grill-hyderabad-1.webp", tag: "Balcony Invisible Grills", alt: "Vertical SS316 stainless cables fitted along an open apartment veranda", pos: "object-[50%_26%]" },
              { src: "/images/amj-window-invisible-grill-hyderabad-3.webp", tag: "Window Invisible Grills", alt: "Floor-to-ceiling apartment window safeguarded with slim SS316 cables", pos: "object-[50%_26%]" },
              { src: "/images/amj-children-safety-net-hyderabad-2.webp", tag: "Children Safety Nets", alt: "Tightly laced child protection netting fitted across a wide home window", pos: "object-[50%_26%]" },
              { src: "/images/amj-pet-safety-net-hyderabad-1.webp", tag: "Pet Safety Nets", alt: "Full-height perimeter balcony safety mesh tailored for indoor cats and dogs", pos: "object-center" },
              { src: "/images/amj-duct-safety-net-hyderabad-1.webp", tag: "Pigeon & Duct Nets", alt: "Vertical utility shaft enclosed with bird-blocking polymer mesh", pos: "object-[50%_28%]" },
            ].map((item) => (
              <div
                key={item.tag}
                className="relative h-56 md:h-72 rounded-2xl overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200/80"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className={`object-cover ${item.pos} group-hover:scale-105 transition-transform duration-500`}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2933]/85 via-[#1F2933]/15 to-transparent" />
                <span className="absolute bottom-3 left-3 bg-[#F26B5B] text-[#1F2933] font-extrabold text-xs px-3 py-1 rounded-full shadow-md">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Service Areas */}
      <section className="py-16 md:py-20 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] border border-[#0B4F6C]/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              Mobile Coverage
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1F2933] tracking-tight">
              Service Areas Across {SITE.city}
            </h2>
            <p className="mt-2 text-[#4B5563] max-w-xl mx-auto text-sm leading-relaxed">
              Every locality listed below is served via on-site technician visits across {SITE.serviceRegion}—not separate branch offices.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className="flex items-center gap-2.5 p-4 bg-white rounded-xl border border-gray-200/85 hover:bg-[#E8F3F6] hover:border-[#0B4F6C]/45 hover:text-[#0B4F6C] transition-all text-[#1F2933] text-sm font-semibold shadow-2xs"
              >
                <svg className="w-4 h-4 text-[#0B4F6C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {loc.area}
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/areas"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B4F6C] hover:underline"
            >
              View full {SITE.city} service area guide →
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Coverage Summary Card */}
      <GoogleMap />

      {/* 11. FAQs */}
      <FAQ items={faqItems} />

      {/* 12. Closing Banner */}
      <CTABanner />
    </>
  );
}
