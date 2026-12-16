import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Balcony Invisible Grills in ${SITE.city} | ${SITE.name}`,
  description: `Balcony invisible grills in ${SITE.city} using SS316 wires and aluminum tracks. Free measurement by ${SITE.name}. Call ${SITE.phoneDisplay}.`,
  path: "/balcony-invisible-grills",
  keywords: [
    "balcony invisible grills in hyderabad",
    "ss316 balcony invisible grill",
    "cable railing grill hyderabad",
    "balcony wire grill installation",
  ],
});

const faqs = [
  {
    question: "How do SS316 invisible grills differ from welded iron grilles?",
    answer:
      "Traditional mild-steel bars block natural light, restrict views, and need repainting when exposed to rain. Invisible grills use slim nylon-coated SS316 stainless steel wires held inside narrow aluminum channels.",
  },
  {
    question: "What spacing is used between vertical balcony wires?",
    answer:
      "Wire spacing is confirmed during your site survey based on whether your priority is toddler safety, pet containment, or unobstructed views.",
  },
  {
    question: "What affects the total estimate for balcony invisible grills?",
    answer:
      "Final quotes vary across a range based on measured balcony sq.ft, vertical vs. horizontal wire spacing, aluminum track length, and corner turns or stiffener bars on tall spans.",
  },
  {
    question: "Can invisible grills be fitted on balconies with glass railings?",
    answer:
      "Yes. Lower aluminum tracks are mounted onto solid concrete curbs or structural slab edges beside the glass panel, never drilled through tempered glass.",
  },
  {
    question: "How do I clean invisible grill cables?",
    answer:
      "The protective nylon sleeve around the SS316 stainless core wipes clean effortlessly using a damp microfiber cloth.",
  },
];

export default function BalconyInvisibleGrillsPage() {
  return (
    <ServicePageTemplate
      title="Balcony Invisible Grills"
      slug="balcony-invisible-grills"
      heroHeadline={`Balcony Invisible Grills in ${SITE.city}`}
      heroSub={`Secure open apartment balconies across ${SITE.serviceRegion} with slim SS316 stainless steel wires that keep skyline views open.`}
      imagePath="/images/amj-balcony-invisible-grill-hyderabad-3.webp"
      imageAlt="Vertical SS316 balcony invisible grill cables aligned neatly across an apartment opening"
      relatedServices={[
        { title: "Window Invisible Grills", slug: "window-invisible-grills" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Children Safety Nets", slug: "children-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Balcony Invisible Grills Are &amp; Where They Suit</h2>
            <p>
              Balcony invisible grills use thin, tensioned SS316 stainless steel cables anchored inside slim aluminum edge channels. High-rise residents in{" "}
              <Link href="/safety-nets-kokapet" className="text-[#0B4F6C] font-semibold hover:underline">Kokapet</Link>,{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-banjara-hills" className="text-[#0B4F6C] font-semibold hover:underline">Banjara Hills</Link>, and{" "}
              <Link href="/safety-nets-jubilee-hills" className="text-[#0B4F6C] font-semibold hover:underline">Jubilee Hills</Link>{" "}
              choose invisible grills when they want rigid wire fall protection without blocking natural light or violating society facade guidelines.
            </p>
          </div>

          <div>
            <h2>Cable Orientation &amp; Track Options</h2>
            <h3>Vertical Cable Layout</h3>
            <p>
              Eliminates horizontal footholds near children&apos;s play areas and keeps outward apartment lines clean.
            </p>
            <h3>Horizontal Layout &amp; Stiffener Support</h3>
            <p>
              Used where side pillar spans suit horizontal runs, or paired with slender cross-stiffeners on tall double-height decks.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> We verify concrete slab edges past false ceilings, glass railing offsets, and exact width/height dimensions on site.</li>
              <li><strong>Quote:</strong> You review SS316 cable and aluminum track samples alongside a written area-based estimate.</li>
              <li><strong>Fit:</strong> Channels are leveled and anchored into solid concrete or structural metal, then wires are threaded and tensioned wire by wire.</li>
              <li><strong>Check:</strong> Track alignment, end-cap covers, and uniform wire tension are checked jointly with you at handover.</li>
            </ol>
          </div>

          <div>
            <h2>Pricing Factors &amp; Care Notes</h2>
            <p>
              Job estimates span a range depending on total balcony area, chosen wire gap spacing, track finish, L-shaped corners, and intermediate stiffeners on tall spans.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Wipe coated cables periodically with a soft damp cloth. Avoid leaning heavy ladders against tensioned wires or hanging heavy pots from tracks.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Balcony Invisible Grill Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  src: "/images/amj-balcony-invisible-grill-hyderabad-1.webp",
                  label: "Vertical Cable Array",
                  alt: "Evenly tensioned vertical SS316 balcony invisible grill strands",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-balcony-invisible-grill-hyderabad-2.webp",
                  label: "Slim Aluminum Track",
                  alt: "Compact aluminum channel track holding invisible grill wires",
                  pos: "object-center",
                },
                {
                  src: "/images/amj-invisible-grill-track-hyderabad-1.webp",
                  label: "Anchor & Tension Finish",
                  alt: "Close-up of stainless steel anchor alignment on invisible grill profile",
                  pos: "object-center",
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
            Browse{" "}
            <Link href="/areas" className="text-[#0B4F6C] font-semibold hover:underline">{SITE.city} coverage areas</Link>{" "}
            or{" "}
            <Link href="/contact#quote-form" className="text-[#0B4F6C] font-semibold hover:underline">request an invisible grill survey</Link>.
          </p>
        </div>
      }
    />
  );
}
