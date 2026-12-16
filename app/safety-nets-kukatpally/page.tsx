import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Priority launch locality 3; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Kukatpally | ${SITE.name}`,
  description: `Balcony safety nets, pigeon netting & SS316 invisible grills in Kukatpally, ${SITE.city}. Measured on site. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-kukatpally",
  noindex: true,
  keywords: [
    "safety nets in kukatpally",
    "balcony safety nets kukatpally",
    "pigeon safety nets kukatpally",
    "window invisible grills kukatpally",
  ],
});

const faqs = [
  {
    question: "Can older independent houses and newer apartments in Kukatpally both be fitted?",
    answer:
      "Yes. Whether your property in Kukatpally has concrete parapet walls, painted MS railings, or glass-and-steel balconies, we adapt stainless hooks or aluminum tracks to match the surface.",
  },
  {
    question: "Do you handle multi-balcony pigeon netting for entire apartments?",
    answer:
      "Yes. Front sit-outs, kitchen wash balconies, and bathroom ventilation ducts can all be covered in one coordinated appointment.",
  },
  {
    question: "Which material handles afternoon heat on west-facing Kukatpally balconies best?",
    answer:
      "UV-stabilized braided HDPE netting or nylon-coated SS316 stainless steel wires resist sun degradation well on exposed upper-floor balconies.",
  },
  {
    question: "How does AMJ Safety Net quote jobs in Kukatpally?",
    answer: `Call ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay} to schedule a free opening measurement; quotes are calculated in writing from exact width and height.`,
  },
];

export default function KukatpallyPage() {
  return (
    <LocationPageTemplate
      area="Kukatpally"
      slug="safety-nets-kukatpally"
      heroHeading="Balcony & Window Safety Nets in Kukatpally"
      heroSub={`Dependable polymer netting and SS316 invisible grills fitted across apartments and independent homes in Kukatpally, ${SITE.city}.`}
      imageSrc="/images/amj-balcony-safety-net-hyderabad-4.webp"
      imageAlt="Multi-bay residential balcony protected with tensioned polymer safety netting"
      imagePosition="object-[50%_28%]"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 not-prose">
            {[
              { label: "Apartments & Flats", note: "High-rise & mid-rise balcony coverage" },
              { label: "Independent Floors", note: "Verandas, setbacks & terrace parapets" },
              { label: "Utility & AC Zones", note: "Clean pigeon exclusion screens" },
            ].map((badge) => (
              <div key={badge.label} className="p-4 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/15">
                <p className="font-heading font-extrabold text-[#0B4F6C] text-sm">{badge.label}</p>
                <p className="text-xs text-[#1F2933] mt-1">{badge.note}</p>
              </div>
            ))}
          </div>

          <div>
            <h2>Housing Types &amp; Safety Needs Across Kukatpally</h2>
            <p>
              Kukatpally spans dense older residential lanes with G+2 independent houses, established mid-rise apartment blocks, and newer high-rise communities. Older flats frequently feature low masonry parapet walls or wide horizontal iron bars, while newer apartments feature glass railings and narrow kitchen utility shafts where pigeons gather behind washing machines and AC outdoor condensers.
            </p>
            <p>
              On independent upper floors and corner verandas, open setbacks and stairhead balconies are frequently exposed to strong monsoon cross-breezes and direct late-afternoon heat. Choosing tightly woven UV-stabilized twine prevents slack pockets from slapping against railings, while neat four-edge lacing stops pigeons from slipping behind overhead plumbing risers or exhaust fan cutouts.
            </p>
            <p>
              {SITE.name} inspects each mounting surface carefully before fitting. On concrete parapets and RCC lintels, stainless steel eyelets hold perimeter tension ropes tautly; on sliding bedroom windows lacking exterior bars, slim SS316 invisible cables preserve fresh air without crowding bedrooms. Families can compare cable gauges and polymer swatches directly next to their window sills during the visit.
            </p>
          </div>

          <div>
            <h2>Dedicated Kukatpally Service Combinations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
              {[
                { href: "/areas/kukatpally/balcony-safety-nets", title: "Balcony Safety Nets", desc: "Full-height nylon or HDPE enclosures for flats and independent floors." },
                { href: "/areas/kukatpally/pigeon-safety-nets", title: "Pigeon Safety Nets", desc: "Bird-blocking mesh for wash balconies, AC brackets, and duct shafts." },
                { href: "/areas/kukatpally/children-safety-nets", title: "Children Safety Nets", desc: "Toddler protection for low parapets, balconies, and indoor stairs." },
                { href: "/areas/kukatpally/pet-safety-nets", title: "Pet Safety Nets", desc: "Heavy polymer netting sealed tightly along base rails for pets." },
                { href: "/areas/kukatpally/balcony-invisible-grills", title: "Balcony Invisible Grills", desc: "SS316 marine steel wires keeping views open without heavy iron." },
                { href: "/areas/kukatpally/window-invisible-grills", title: "Window Invisible Grills", desc: "Sleek coated cables for sliding and casement windows." },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="p-4 rounded-2xl border border-gray-200 bg-[#FAFAFA] hover:border-[#0B4F6C]/45 hover:bg-[#E8F3F6]/45 transition-colors block"
                >
                  <p className="font-heading font-bold text-[#0B4F6C] text-sm">{card.title} in Kukatpally →</p>
                  <p className="text-xs text-[#4B5563] mt-1">{card.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2>Site Fitment Details &amp; Surrounding Areas</h2>
            <p>
              During your Kukatpally survey, our crew checks mortar condition on older brick walls, drainage pipe cutouts in utility areas, and window track clearance so shutters slide freely. Physical sample coils and SS316 cable pieces are shown on site before confirming pricing. Where exterior wall paint or weatherproofing coats are fresh, anchors are spaced thoughtfully along structural lintels so water run-off drips cleanly without pooling around clips. For homes featuring open terrace stairs or recessed courtyard light shafts, we trace exact overhang dimensions so upper framing sits square and leaves zero exposed bird roosting ledges.
            </p>
            <p>
              Whether you need child safety barriers along an independent staircase veranda, heavy polymer netting for an indoor cat, or full pigeon exclusion over a kitchen wash bay, proprietor {SITE.proprietor} issues a written square-foot calculation before starting fitment and verifies every corner knot with you upon completion. Every appointment follows one transparent four-stage sequence—Measure, Quote, Fit, and Check—so families know wall hardware and final pricing before drilling begins.
            </p>
            <p>
              We also serve adjacent West and North Hyderabad residential zones including{" "}
              <Link href="/safety-nets-miyapur" className="text-[#0B4F6C] font-semibold hover:underline">Miyapur</Link>,{" "}
              <Link href="/safety-nets-kondapur" className="text-[#0B4F6C] font-semibold hover:underline">Kondapur</Link>,{" "}
              <Link href="/safety-nets-madhapur" className="text-[#0B4F6C] font-semibold hover:underline">Madhapur</Link>, and{" "}
              <Link href="/safety-nets-kompally" className="text-[#0B4F6C] font-semibold hover:underline">Kompally</Link>{" "}
              (nearby colonies confirmed on inquiry `[VERIFY]`).
            </p>
          </div>
        </div>
      }
    />
  );
}
