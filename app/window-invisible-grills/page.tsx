import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Window Invisible Grills in ${SITE.city} | ${SITE.name}`,
  description: `Window invisible grills in ${SITE.city} for sliding & casement windows using SS316 wires. Free survey by ${SITE.name}. Call ${SITE.phoneDisplay}.`,
  path: "/window-invisible-grills",
  keywords: [
    "window invisible grills in hyderabad",
    "ss316 window safety wires hyderabad",
    "sliding window invisible grill",
    "bedroom window wire grill",
  ],
});

const faqs = [
  {
    question: "Can invisible grills be fitted on sliding UPVC or aluminum windows?",
    answer:
      "Yes. Our technician checks your window frame clearance during the site survey so the aluminum track sits neatly on the sill or outer reveal without blocking sliding shutters or mosquito mesh.",
  },
  {
    question: "Do window invisible grills darken bedrooms or study rooms?",
    answer:
      "No. Because the coated SS316 wires are very slim, natural light and outdoor views pass through with minimal visual obstruction.",
  },
  {
    question: "What factors influence the cost of window invisible grills?",
    answer:
      "Pricing varies by total square footage across all windows, wire spacing chosen, sill masonry vs. outer reveal mounting, and multi-track frame offsets.",
  },
  {
    question: "Are window invisible grills suitable for homes with young kids?",
    answer:
      "Yes. Tightly tensioned SS316 wires help prevent accidental falls from wide bedroom or living-room windows while keeping rooms airy.",
  },
  {
    question: "How should window invisible grill wires be cleaned?",
    answer:
      "Dust wipes away cleanly from the smooth nylon-coated SS316 strands with a damp microfiber cloth whenever you clean window glass.",
  },
];

export default function WindowInvisibleGrillsPage() {
  return (
    <ServicePageTemplate
      title="Window Invisible Grills"
      slug="window-invisible-grills"
      heroHeadline={`Window Invisible Grills in ${SITE.city}`}
      heroSub={`Protect sliding, casement, and panoramic windows across ${SITE.serviceRegion} with slim SS316 stainless wires—zero heavy bars.`}
      imagePath="/images/amj-window-invisible-grill-hyderabad-1.webp"
      imageAlt="Slim coated SS316 window invisible grill wires fitted cleanly beside sliding glass"
      imagePosition="object-[50%_26%]"
      relatedServices={[
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Children Safety Nets", slug: "children-safety-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Window Invisible Grills Are &amp; Where They Suit</h2>
            <p>
              Full-height bedroom windows and low-sill living room bays across{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-kokapet" className="text-[#0B4F6C] font-semibold hover:underline">Kokapet</Link>,{" "}
              <Link href="/safety-nets-madhapur" className="text-[#0B4F6C] font-semibold hover:underline">Madhapur</Link>, and{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#0B4F6C] font-semibold hover:underline">Kukatpally</Link>{" "}
              often arrive without exterior iron grilles. Window invisible grills provide sleek SS316 wire protection while leaving sliding shutters, blinds, and mosquito screens easy to operate.
            </p>
          </div>

          <div>
            <h2>Compatible Window Styles &amp; Variants</h2>
            <h3>Two-Track &amp; Three-Track Sliders</h3>
            <p>
              Tracks mount onto the outer masonry sill or reveal clear of moving glass and mesh panels.
            </p>
            <h3>Casement &amp; Panoramic Full-Height Bays</h3>
            <p>
              Vertical or horizontal wire layouts matched cleanly to bedroom, study, or stairwell window frames.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> We check shutter travel, sill width, and window reveal depth across every room on site.</li>
              <li><strong>Quote:</strong> You examine SS316 cable samples and receive a clear per-window and total estimate.</li>
              <li><strong>Fit:</strong> Slim aluminum tracks are fixed into structural masonry/framing and cables tensioned evenly across the bay.</li>
              <li><strong>Check:</strong> Window shutter movement and cable firmness are tested together with you before wrap-up.</li>
            </ol>
          </div>

          <div>
            <h2>Factors Affecting Price &amp; Maintenance</h2>
            <p>
              Final estimates vary across a range depending on total window sq.ft, number of separate openings, wire gap spacing, and masonry sill prep.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Wipe coated SS316 strands gently with a damp cloth during regular window cleaning and check channel fasteners visually once a season.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Window Invisible Grill Profiles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  src: "/images/amj-window-invisible-grill-hyderabad-1.webp",
                  label: "Sliding Window Setup",
                  alt: "SS316 window safety cables aligned beside sliding apartment windows",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-window-invisible-grill-hyderabad-2.webp",
                  label: "Tall Bedroom Window",
                  alt: "Coated SS316 window invisible grill fitted across a tall bedroom opening",
                  pos: "object-center",
                },
                {
                  src: "/images/amj-window-invisible-grill-hyderabad-3.webp",
                  label: "Panoramic Window Array",
                  alt: "Floor-to-ceiling apartment window safeguarded with slim SS316 wires",
                  pos: "object-[50%_26%]",
                },
              ].map((photo) => (
                <div key={photo.src} className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs">
                  <div className="relative aspect-[4/3] w-full bg-[#E8F3F6]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className={`object-cover ${photo.pos}`}
                      loading="lazy"
                    />
                  </div>
                  <p className="px-3.5 py-2.5 text-xs font-bold text-[#1F2933]">{photo.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm">
            Explore{" "}
            <Link href="/areas" className="text-[#0B4F6C] font-semibold hover:underline">{SITE.city} coverage zones</Link>{" "}
            or{" "}
            <Link href="/contact#quote-form" className="text-[#0B4F6C] font-semibold hover:underline">book a window measurement</Link>.
          </p>
        </div>
      }
    />
  );
}
