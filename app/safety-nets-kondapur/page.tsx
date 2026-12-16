import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Priority launch locality 2; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Kondapur | ${SITE.name}`,
  description: `Child, pet, pigeon & balcony safety nets and SS316 invisible grills in Kondapur, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-kondapur",
  noindex: true,
  keywords: [
    "safety nets in kondapur",
    "children safety nets kondapur",
    "balcony safety nets kondapur",
    "invisible grills kondapur",
  ],
});

const faqs = [
  {
    question: "Can Kondapur duplex apartments get both balconies and indoor stairs netted?",
    answer:
      "Yes. We measure exterior balconies, indoor duplex stair railings, and open upper landings in a single visit so child protection remains consistent throughout the home.",
  },
  {
    question: "Will transparent nylon netting spoil exterior balcony aesthetics in gated societies?",
    answer:
      "Fine transparent nylon and slim SS316 invisible cables stay unobtrusive from street level, helping residents align with gated community facade standards.",
  },
  {
    question: "What makes pet safety nets in Kondapur suitable for cats?",
    answer:
      "We lace all four edges tightly into structural walls and floor curbs using heavier polymer twine so curious cats cannot push beneath bottom rails.",
  },
  {
    question: "How long does it take to receive a quote after measurement in Kondapur?",
    answer:
      "Your technician calculates measured square footage on site and shares a clear itemized quote immediately during the survey visit.",
  },
];

export default function KondapurPage() {
  return (
    <LocationPageTemplate
      area="Kondapur"
      slug="safety-nets-kondapur"
      heroHeading="Child, Balcony & Pigeon Safety Nets in Kondapur"
      heroSub={`Tailored fall barriers for family apartments, duplex stairs, and open balconies across Kondapur, ${SITE.city}.`}
      imageSrc="/images/amj-children-safety-net-hyderabad-1.webp"
      imageAlt="Close-spaced child protection netting anchored along an apartment balcony rail"
      imagePosition="object-[50%_22%]"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Housing Mix &amp; Protection Needs Across Kondapur</h2>
            <p>
              Kondapur combines mid-rise family apartment communities, dense standalone flat blocks, and spacious multi-level duplex homes. Many residences feature wide open sit-outs beside living rooms, horizontal metal balustrade rails, low bedroom sliding windows, and indoor duplex staircases where toddlers and pets spend active hours. Older builder floors also feature narrow recessed lightwells and shared ventilation corridors where birds tend to perch overnight near kitchen exhaust ducts and washing machines.
            </p>
            <p>
              Because standalone blocks and gated enclaves sit close to main arterial lanes and tree-lined side streets, balconies here often encounter both afternoon sun glare and frequent pigeon roosting around wash-area water heaters and AC brackets. Leaving even a palm-wide space beneath overhead utility beams invites recurring nesting mess beside drying laundry. Fitting continuous edge-to-edge lacing eliminates those narrow entry points while preserving steady air circulation across utility zones.
            </p>
            <p>
              {SITE.name} approaches Kondapur households with a room-by-room safety perspective—closing outdoor balcony openings cleanly while also addressing indoor stairwell baluster gaps and utility laundry balconies prone to pigeon roosting. Before measuring, we confirm whether families prefer transparent monofilament strands for daylight halls, heavier braided HDPE around pets, or SS316 cable tracks along large sliding windows. Holding actual cord gauges against your wall paint makes selecting the finish clear and stress-free.
            </p>
          </div>

          <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-[#0B4F6C] text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Home Zone</th>
                  <th className="px-4 py-3 font-bold">Recommended System</th>
                  <th className="px-4 py-3 font-bold">Key Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white text-[#4B5563]">
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#1F2933]">Main Sit-Out Balcony</td>
                  <td className="px-4 py-3">Balcony Net or SS316 Grill</td>
                  <td className="px-4 py-3">Unblocked breeze with full-height safety</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#1F2933]">Duplex Staircase</td>
                  <td className="px-4 py-3">Children Safety Net</td>
                  <td className="px-4 py-3">Eliminates open baluster footholds</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#1F2933]">Wash &amp; Utility Bay</td>
                  <td className="px-4 py-3">Pigeon Safety Net</td>
                  <td className="px-4 py-3">Keeps birds away from laundry &amp; AC units</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <h2>Explore Dedicated Kondapur Service Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
              {[
                { href: "/areas/kondapur/children-safety-nets", title: "Children Safety Nets", desc: "Balcony, window, and indoor duplex stair barrier mesh." },
                { href: "/areas/kondapur/balcony-safety-nets", title: "Balcony Safety Nets", desc: "Clear nylon and UV-treated HDPE balcony enclosures." },
                { href: "/areas/kondapur/pet-safety-nets", title: "Pet Safety Nets", desc: "Tight four-edge sealed balcony mesh for cats and small dogs." },
                { href: "/areas/kondapur/pigeon-safety-nets", title: "Pigeon Safety Nets", desc: "Utility wash bay and AC compressor bird barriers." },
                { href: "/areas/kondapur/balcony-invisible-grills", title: "Balcony Invisible Grills", desc: "Slender SS316 cables in compact aluminum channels." },
                { href: "/areas/kondapur/window-invisible-grills", title: "Window Invisible Grills", desc: "Bedroom and living-room sliding window wire protection." },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="p-4 rounded-2xl border border-gray-200 bg-[#FAFAFA] hover:border-[#0B4F6C]/45 hover:bg-[#E8F3F6]/45 transition-colors block"
                >
                  <p className="font-heading font-bold text-[#0B4F6C] text-sm">{card.title} in Kondapur →</p>
                  <p className="text-xs text-[#4B5563] mt-1">{card.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2>Installation Notes &amp; Nearby Service Zones</h2>
            <p>
              In Kondapur duplexes and standalone flats, timber stair handrails, painted mild-steel railings, and exterior brick masonry require varied fastener choices. Proprietor {SITE.proprietor} checks each surface during measurement so anchors hold cleanly without splitting wood trim or plaster. Where glass balconies or wooden pergolas frame terrace edges, border cords are anchored only into masonry pillars and overhead structural beams rather than brittle trims.
            </p>
            <p>
              During fitting, our crew shields nearby tiles before drilling, threads heavy perimeter ropes through every outer square, and checks child and pet safety clearances at railing level before wrapping up. You receive transparent square-foot measurement notes in writing prior to work starting so costs remain clear from survey to final handover. Residents with indoor pets or toddlers also receive simple inspection tips for periodically checking wall hooks and border tension after seasonal wind storms.
            </p>
            <p>
              From Kondapur, our visiting crew also covers nearby zones including{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-madhapur" className="text-[#0B4F6C] font-semibold hover:underline">Madhapur</Link>,{" "}
              <Link href="/safety-nets-miyapur" className="text-[#0B4F6C] font-semibold hover:underline">Miyapur</Link>, and{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#0B4F6C] font-semibold hover:underline">Kukatpally</Link>{" "}
              (adjacent sub-localities confirmed on call `[VERIFY]`).
            </p>
          </div>
        </div>
      }
    />
  );
}
