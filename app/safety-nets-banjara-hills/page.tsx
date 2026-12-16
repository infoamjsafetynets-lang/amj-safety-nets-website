import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Invisible Grills & Safety Nets in Banjara Hills | ${SITE.name}`,
  description: `Discreet SS316 invisible grills and balcony safety nets in Banjara Hills, ${SITE.city}. Measured on site. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-banjara-hills",
  noindex: true,
  keywords: ["invisible grills banjara hills", "safety nets banjara hills", "balcony grills banjara hills"],
});

const faqs = [
  {
    question: "Which option preserves greenery and architectural views best in Banjara Hills?",
    answer:
      "Slim nylon-coated SS316 invisible grills and fine transparent monofilament nets keep outward views clean while avoiding heavy iron fabrication.",
  },
  {
    question: "Can invisible grill tracks match dark or neutral window frames?",
    answer:
      "During your site visit, we inspect existing window frame finishes and concrete reveals to choose an unobtrusive aluminum channel placement.",
  },
];

export default function BanjaraHillsPage() {
  return (
    <LocationPageTemplate
      area="Banjara Hills"
      slug="safety-nets-banjara-hills"
      heroHeading="SS316 Invisible Grills & Safety Nets in Banjara Hills"
      heroSub={`Low-visibility balcony cable grills, window protection, and clear safety netting tailored for homes in Banjara Hills, ${SITE.city}.`}
      imageSrc="/images/amj-balcony-invisible-grill-hyderabad-2.webp"
      imageAlt="Slim anodized aluminum track housing vertical SS316 invisible grill wires"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Low-Profile Protection for Banjara Hills Apartments &amp; Residences</h2>
            <p>
              Homes across Banjara Hills often prioritize open tree-lined views, generous glass facades, and clean exterior stone or stucco finishes. Traditional welded iron bars clash with contemporary elevations and require periodic repainting after monsoon seasons.
            </p>
            <p>
              {SITE.name} fits discreet SS316 invisible grills and ultra-fine transparent netting inside existing architectural lines, protecting family members and pets without altering the visual balance of living spaces. Every balcony opening, bedroom window reveal, and utility alcove is measured carefully in person before cutting wire lengths or fastening track channels.
            </p>
            <p>
              During your measurement appointment, proprietor {SITE.proprietor} checks stone cladding depth, painted timber edges, and structural RCC beams so wall anchors hold solidly without cracking decorative finishes. You can compare slim stainless cables beside clear nylon mesh right against your living-room daylight before approving an itemized quotation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0B4F6C] text-white not-prose space-y-3">
            <h2 className="font-heading text-xl font-extrabold">
              Why Residents Compare Both Systems Side by Side
            </h2>
            <p className="text-sm text-[#E8F3F6] leading-relaxed">
              Some rooms call for the crisp, rigid lines of SS316 vertical wires, while recessed utility alcoves or pet play zones benefit from tight polymer mesh. Bring both options to your balcony light during a single measurement visit.
            </p>
          </div>

          <div>
            <h2>Recommended Systems for Banjara Hills</h2>
            <ul>
              <li><Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">Balcony Invisible Grills</Link> — tensioned marine-grade stainless steel wires along open verandas.</li>
              <li><Link href="/window-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">Window Invisible Grills</Link> — slim safety strands fitted neatly beside sliding or casement glass.</li>
              <li><Link href="/pigeon-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">Pigeon Safety Nets</Link> — quiet exclusion screens for hidden AC ledges and service shafts.</li>
            </ul>
          </div>
        </div>
      }
    />
  );
}
