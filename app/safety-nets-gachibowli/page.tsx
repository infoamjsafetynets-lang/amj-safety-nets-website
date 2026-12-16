import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Priority launch locality 1; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Gachibowli | ${SITE.name}`,
  description: `Balcony, child, pet & pigeon safety nets plus SS316 invisible grills in Gachibowli, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-gachibowli",
  noindex: true,
  keywords: [
    "safety nets in gachibowli",
    "balcony safety nets gachibowli",
    "invisible grills gachibowli",
    "pigeon nets gachibowli",
  ],
});

const faqs = [
  {
    question: "What balcony protection suits tall residential towers in Gachibowli?",
    answer:
      "Upper-floor flats in Gachibowli experience brisk afternoon crosswinds, so homeowners usually choose either UV-treated HDPE netting with tight perimeter cords or slim 2mm SS316 invisible grills mounted in aluminum edge channels.",
  },
  {
    question: "How does AMJ Safety Net anchor systems on glass railings in Gachibowli?",
    answer:
      "We never drill into toughened glass balustrades. Anchors and aluminum tracks are fastened into concrete floor curbs, side structural pillars, and overhead RCC slab beams.",
  },
  {
    question: "Can utility wash balconies and AC ledges in Gachibowli be covered together?",
    answer:
      "Yes. During one measurement appointment, our technician measures your main sit-out balcony, utility wash area, and exterior AC compressor ledge so every opening is protected cleanly.",
  },
  {
    question: "Are balcony safety nets and SS316 invisible grills accepted by Gachibowli residential societies?",
    answer:
      "Most gated societies permit transparent nylon nets and thin SS316 wires because they stay inside balcony lines without changing exterior paintwork. Confirming with your building office beforehand ensures smooth gate entry.",
  },
  {
    question: "How do I schedule a Gachibowli site survey with AMJ Safety Net?",
    answer: `Call ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay}, or send balcony photos on WhatsApp to arrange a free on-site measurement in Gachibowli.`,
  },
];

export default function GachibowliPage() {
  return (
    <LocationPageTemplate
      area="Gachibowli"
      slug="safety-nets-gachibowli"
      heroHeading="Safety Nets & Invisible Grills in Gachibowli"
      heroSub={`On-site balcony measurements, polymer netting samples, and SS316 invisible grill fitting across Gachibowli, ${SITE.city}.`}
      imageSrc="/images/amj-balcony-invisible-grill-hyderabad-3.webp"
      imageAlt="SS316 vertical balcony invisible grill cables overlooking a skyline"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-2">
              Housing Styles &amp; Balcony Needs in Gachibowli
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Gachibowli is dominated by multi-storey gated apartment towers, high-rise residential clusters, and modern villa enclaves. These buildings feature expansive sit-out verandas, waist-high toughened glass balustrades, floor-to-ceiling bedroom windows, and narrow utility balconies housing washing machines and split-AC condensers. While tall elevations maximize natural daylight, brisk seasonal crosswinds and wide railing spans create daily fall risks for young children, curious indoor cats, and small dogs—alongside persistent pigeon nesting in sheltered utility bays.
            </p>
          </div>

          <div>
            <h2>How {SITE.name} Evaluates Gachibowli Apartments</h2>
            <p>
              Before recommending any material, proprietor {SITE.proprietor} and our measuring crew inspect railing top thickness, overhead RCC slab reach behind decorative false ceilings, and exterior tile cladding along side walls. Rather than fastening brackets into brittle ceramic tiles or tempered glass panels, we locate load-bearing concrete beams and solid window frames so anchors stay rigid under steady wind tension. Across high-rise gated towers, measuring the exact clearance between sliding balcony door handles and the proposed cable line ensures curtains and mosquito shutters still open effortlessly once protection is in place.
            </p>
            <p>
              Many residential towers in Gachibowli incorporate recessed balcony ceiling lights, rain-drip grooves along outer beam lips, and aluminium cladding trim near sliding living-room doors. Mapping those details during the initial measurement avoids accidental contact with concealed lighting conduits and keeps sliding door tracks unobstructed. For corner sit-outs spanning two sides, we also check pillar alignment and parapet step-downs so vertical cables or taut perimeter border cords line up evenly around turns without awkward sagging gaps.
            </p>
            <p>
              Homeowners can inspect transparent nylon monofilament coils, UV-stabilized braided HDPE strands, and coated SS316 stainless steel cables right against their own living-room light before approving a written square-foot estimate. Reviewing real physical swatches beside your own flooring and glass railing removes any guesswork over thickness, reflection, and outdoor visibility.
            </p>
          </div>

          <div>
            <h2>Suitable Services for Gachibowli Homes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
              {[
                { href: "/areas/gachibowli/balcony-safety-nets", title: "Balcony Safety Nets", desc: "Full floor-to-ceiling nylon or HDPE enclosures for tall residential balconies." },
                { href: "/areas/gachibowli/balcony-invisible-grills", title: "Balcony Invisible Grills", desc: "Slim vertical SS316 wires in aluminum tracks for glass-railing towers." },
                { href: "/areas/gachibowli/window-invisible-grills", title: "Window Invisible Grills", desc: "Coated stainless strands fitted clear of sliding bedroom shutters." },
                { href: "/areas/gachibowli/children-safety-nets", title: "Children Safety Nets", desc: "Close-spaced soft mesh for toddler balcony and duplex stair edges." },
                { href: "/areas/gachibowli/pet-safety-nets", title: "Pet Safety Nets", desc: "Four-edge sealed heavy polymer enclosures for indoor cats and dogs." },
                { href: "/areas/gachibowli/pigeon-safety-nets", title: "Pigeon Safety Nets", desc: "Zero-gap bird netting for utility wash balconies and AC ledges." },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="p-4 rounded-2xl border border-gray-200 bg-[#FAFAFA] hover:border-[#0B4F6C]/45 hover:bg-[#E8F3F6]/45 transition-colors block"
                >
                  <p className="font-heading font-bold text-[#0B4F6C] text-sm">{card.title} in Gachibowli →</p>
                  <p className="text-xs text-[#4B5563] mt-1">{card.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2>Installation Considerations &amp; Nearby Localities</h2>
            <p>
              High-floor Gachibowli apartments typically require facility management work passes, specific daytime drilling hours, and exact false-ceiling clearance checks before drilling overhead concrete soffits. Our team coordinates survey timings around your society rules and carries stainless steel fasteners suited for exposed upper-floor weather.
            </p>
            <p>
              Families moving into newly handed-over flats often request two complementary setups during a single visit: sleek vertical SS316 invisible grills across the main living-room balcony to satisfy elevation guidelines, paired with close-mesh pigeon exclusion netting inside washroom shafts and split-AC utility niches. Once hardware is fitted, we test perimeter tightness at floor skirting height and walk residents through easy mild-soap wipe-down care.
            </p>
            <p>
              Alongside Gachibowli, our mobile technicians also schedule visits for nearby residential corridors such as{" "}
              <Link href="/safety-nets-kokapet" className="text-[#0B4F6C] font-semibold hover:underline">Kokapet</Link>,{" "}
              <Link href="/safety-nets-kondapur" className="text-[#0B4F6C] font-semibold hover:underline">Kondapur</Link>,{" "}
              <Link href="/safety-nets-madhapur" className="text-[#0B4F6C] font-semibold hover:underline">Madhapur</Link>, and{" "}
              <Link href="/safety-nets-manikonda" className="text-[#0B4F6C] font-semibold hover:underline">Manikonda</Link>{" "}
              (additional neighboring pockets subject to route confirmation `[VERIFY]`). Calling ahead lets our crew group morning measurements and bring both transparent monofilament spools and SS316 coated wire samples directly to your apartment tower for a side-by-side comparison.
            </p>
          </div>
        </div>
      }
    />
  );
}
