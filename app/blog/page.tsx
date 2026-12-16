import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Homeowner Reading Corner | ${SITE.name}`,
  description: `Short practical articles from ${SITE.name} covering netting grades, SS316 cable care, child safety checks, and bird screens in ${SITE.city}.`,
  path: "/blog",
  keywords: [
    "amj safety net articles",
    "balcony protection tips",
    "cable grill guide",
  ],
});

const GUIDE_LIST = [
  {
    slug: "best-safety-nets-hyderabad",
    topic: "Buyer Guide",
    heading: "How to Choose Balcony Safety Nets for an Apartment",
    publishedOn: "2026-01-12",
    excerpt: "Walk through mesh materials, clear nylon vs HDPE swatches, anchoring surfaces, and society checks before fitting.",
    duration: "6 min read",
  },
  {
    slug: "invisible-grills-vs-traditional",
    topic: "System Comparison",
    heading: "Invisible Grills vs Safety Nets",
    publishedOn: "2026-01-24",
    excerpt: "Compare tensioned SS316 cables against knotted netting across visibility, bird control, facade rules, and care.",
    duration: "6 min read",
  },
  {
    slug: "balcony-safety-nets-price",
    topic: "Measuring",
    heading: "What Technicians Check Before Issuing a Netting Quote",
    publishedOn: "2026-02-04",
    excerpt: "See how clear wall spans, return corners, cord gauge, and concrete lintels shape itemized estimates.",
    duration: "4 min read",
  },
  {
    slug: "benefits-of-invisible-grills",
    topic: "Grills",
    heading: "Why Many Flat Residents Choose Thin SS316 Balcony Wires",
    publishedOn: "2026-02-15",
    excerpt: "Understand track anchoring, vertical cable tension, and effortless cloth wipe-downs.",
    duration: "4 min read",
  },
  {
    slug: "protect-children-safety-nets",
    topic: "Family Care",
    heading: "Closing Gap Hazards on Balconies, Windows & Duplex Stairs",
    publishedOn: "2026-02-26",
    excerpt: "Room-by-room notes on securing horizontal railings, low sills, and indoor stair openings.",
    duration: "4 min read",
  },
  {
    slug: "bird-net-installation-guide",
    topic: "Bird Screens",
    heading: "Pigeon Netting for Apartment Balconies",
    publishedOn: "2026-03-08",
    excerpt: "Spot entry gaps, compare nylon vs HDPE mesh, seal pipe sleeves, and keep AC airflow open.",
    duration: "6 min read",
  },
  {
    slug: "child-and-pet-balcony-safety",
    topic: "Family & Pets",
    heading: "Child and Pet Safety on Apartment Balconies",
    publishedOn: "2026-04-02",
    excerpt: "Check railing gaps, floor-curb sealing, cord strength, and everyday balcony habits for kids and pets.",
    duration: "6 min read",
  },
];

export default function BlogIndexPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Guides", url: `${SITE.url}/blog` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Reading Corner", href: "/blog" }]} />

      <section className="py-16 md:py-20 bg-[#0B4F6C] text-white text-center border-b border-[#07384D]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Customer Notes
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Homeowner Guides for {SITE.city} Residences
          </h1>
          <p className="text-lg text-[#E8F3F6] max-w-2xl mx-auto leading-relaxed">
            Straightforward articles prepared by {SITE.name} on choosing mesh strands, caring for SS316 wires, and preparing balconies for site surveys.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUIDE_LIST.map((guide) => (
              <Link
                key={guide.slug}
                href={`/blog/${guide.slug}`}
                className="group flex flex-col justify-between bg-[#FAFAFA] hover:bg-white rounded-2xl border border-gray-200/90 p-6 shadow-2xs hover:shadow-lg hover:-translate-y-1 hover:border-[#0B4F6C]/45 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                      {guide.topic}
                    </span>
                    <span className="text-xs text-[#4B5563] font-medium">{guide.duration}</span>
                  </div>
                  <h2 className="font-heading font-extrabold text-[#1F2933] text-lg leading-snug mb-2.5 group-hover:text-[#0B4F6C] transition-colors">
                    {guide.heading}
                  </h2>
                  <p className="text-[#4B5563] text-sm leading-relaxed">{guide.excerpt}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200/70 flex items-center justify-between text-xs font-bold text-[#0B4F6C]">
                  <time dateTime={guide.publishedOn}>{guide.publishedOn}</time>
                  <span>Open Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Inspect Physical Swatches at Home"
        subtitle={`Book an on-site visit across ${SITE.city} to look at mesh coils and SS316 cable samples directly against your railings.`}
      />
    </>
  );
}
