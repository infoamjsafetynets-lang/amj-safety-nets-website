import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { AREAS_CONFIRMED } from "@/lib/constants";
import LocationPageTemplate from "@/components/LocationPageTemplate";

export const metadata = buildMetadata({
  title: `Safety Nets in Nagole | ${SITE.name}`,
  description: `High-rise balcony safety nets, duct nets & SS316 invisible grills for Nagole apartments, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-nagole",
  noindex: !AREAS_CONFIRMED,
  keywords: [
    "safety nets nagole",
    "balcony safety nets nagole",
    "invisible grills nagole",
    "duct safety nets nagole",
  ],
});

const faqs = [
  {
    question: "Are subtle safety options available if our Nagole apartment association has facade rules?",
    answer: `Yes. Many Nagole residential complexes ask for low-visibility exteriors; thin translucent nylon nets or vertically tensioned 2mm SS316 invisible grills blend discreetly from street height.`,
  },
  {
    question: "Can high-floor Nagole flats get strong tensioned nets against evening winds?",
    answer: `Yes. For upper-level apartments facing open wind gusts around Nagole, we thread galvanized steel perimeter borders and place intermediate tie points so meshes neither billow nor slap railings.`,
  },
  {
    question: "Do you inspect common duct shafts as well as living room balconies?",
    answer: `Yes, our survey covers kitchen utility alcoves, bedroom French windows, and open plumbing chases during the same site appointment.`,
  },
];

export default function NagolePage() {
  return (
    <LocationPageTemplate
      area="Nagole"
      slug="safety-nets-nagole"
      heroEyebrow="East Corridor Townships · Nagole"
      heroHeading="High-Rise Balcony Nets & Invisible Grills in Nagole"
      heroSub={`Discreet SS316 stainless grill tracks, child-safe balcony netting, and pigeon-proof duct screens installed cleanly across Nagole complexes.`}
      solutionsHeading="Township-Ready Safety Systems for Nagole"
      ctaTitle="Schedule a Nagole Survey Visit"
      ctaSubtitle={`Speak directly with ${SITE.proprietor} on ${SITE.phoneDisplay} for sample inspection and square-foot estimates.`}
      imageSrc="/images/amj-balcony-invisible-grill-hyderabad-2.webp"
      imageAlt="Discreet SS316 invisible wire grill installed along a multi-storey residential balcony in Nagole"
      faqs={faqs}
      content={
        <div className="space-y-8 text-[#4B5563] text-base leading-relaxed">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Wind-Steady Balcony Screening for Nagole Residential Towers
            </h2>
            <p>
              With modern multi-tower residential layouts growing across Nagole, elevated balconies enjoy open cross-breezes alongside real challenges: wind exposure, glass-railing gaps, high perches tempting pigeons, and building society facade norms that discourage bulky iron cages.
            </p>
            <p>
              Operating comfortably within our 50 km Greater Hyderabad radius from Kharmanghat, {SITE.name} fits precision-spaced aluminum tracks for SS316 invisible grills and taut border-wired polymer netting tailored to modern concrete towers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3">
              <h3 className="font-heading text-lg font-extrabold text-[#0B4F6C]">
                Child &amp; Pet Balcony Protection
              </h3>
              <p className="text-sm text-[#4B5563]">
                Full slab-to-soffit enclosures eliminate climbable ledges and accidental gaps around glass railings, letting young children and pets enjoy fresh air securely.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3">
              <h3 className="font-heading text-lg font-extrabold text-[#0B4F6C]">
                Pigeon &amp; Open-Duct Exclusion
              </h3>
              <p className="text-sm text-[#4B5563]">
                Vertical shaft nets and wash-area curtains block pigeon entry behind utility plumbing without restricting airflow to kitchen exhausts or AC condensers.
              </p>
            </div>
          </div>

          <div className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-6 space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Clean Anchoring Process on Modern Towers
            </h2>
            <ul className="space-y-2 text-sm text-[#4B5563]">
              <li>&bull; <strong className="text-[#1F2933]">Association Check:</strong> Confirm tower rules on exterior net hue or vertical SS316 cable direction prior to installation.</li>
              <li>&bull; <strong className="text-[#1F2933]">Measured Anchor Pitch:</strong> Fasteners are aligned carefully away from concealed conduit paths or glass rail bolts.</li>
              <li>&bull; <strong className="text-[#1F2933]">Final Tension Check:</strong> Cable stiffeners or net perimeter wires are tension-checked corner to corner before cleanup.</li>
            </ul>
          </div>

          <p className="text-sm text-[#4B5563]">
            Read more on{" "}
            <Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-bold hover:underline">Balcony Invisible Grills</Link>,{" "}
            <Link href="/duct-area-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Duct Area Safety Nets</Link>,{" "}
            <Link href="/children-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Children Safety Nets</Link>, and{" "}
            <Link href="/cricket-practice-nets" className="text-[#0B4F6C] font-bold hover:underline">Cricket Practice Nets</Link>. Nearby covered neighborhoods:{" "}
            <Link href="/safety-nets-uppal" className="text-[#0B4F6C] font-bold hover:underline">Uppal</Link>,{" "}
            <Link href="/safety-nets-lb-nagar" className="text-[#0B4F6C] font-bold hover:underline">LB Nagar</Link>, and{" "}
            <Link href="/safety-nets-vanasthalipuram" className="text-[#0B4F6C] font-bold hover:underline">Vanasthalipuram</Link>, or{" "}
            <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">request an appointment</Link>.
          </p>
        </div>
      }
    />
  );
}
