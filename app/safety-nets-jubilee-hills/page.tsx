import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Invisible Grills & Safety Nets in Jubilee Hills | ${SITE.name}`,
  description: `Custom SS316 invisible grills and safety nets for villas and flats in Jubilee Hills, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-jubilee-hills",
  noindex: true,
  keywords: ["invisible grills jubilee hills", "safety nets jubilee hills", "terrace net jubilee hills"],
});

const faqs = [
  {
    question: "Can custom-sized invisible grills be fitted on double-height villa balconies in Jubilee Hills?",
    answer:
      "Yes. Taller spans and wide deck openings are measured carefully on site to plan intermediate bracing or appropriate track placement before quoting.",
  },
  {
    question: "Do you inspect stone, wood, or concrete surfaces before drilling in Jubilee Hills?",
    answer:
      "Always. We check whether framing sits on solid RCC beams, masonry, or structural metal so delicate stone cladding is respected.",
  },
  {
    question: "Can pet protection and child stair nets be combined in independent houses?",
    answer:
      "Yes. Open interior staircases, terrace sit-outs, and bedroom windows can all be measured and secured cleanly in one schedule.",
  },
];

export default function JubileeHillsPage() {
  return (
    <LocationPageTemplate
      area="Jubilee Hills"
      slug="safety-nets-jubilee-hills"
      heroHeading="Bespoke Invisible Grills & Safety Nets in Jubilee Hills"
      heroSub={`Tailored SS316 cable systems and high-clarity polymer netting for villas, duplexes, and apartments in Jubilee Hills, ${SITE.city}.`}
      imageSrc="/images/amj-balcony-invisible-grill-hyderabad-1.webp"
      imageAlt="Architectural SS316 invisible grill cables lined up evenly across a wide balcony"
      imagePosition="object-[50%_26%]"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Respecting Architectural Finishes in Jubilee Hills Homes</h2>
            <p>
              Independent residences, multi-level villas, and boutique apartments in Jubilee Hills feature wide terrace verandas, open internal stairways, and floor-to-ceiling glass bays. Standard off-the-shelf safety barriers rarely suit non-standard ceiling heights or custom stonework.
            </p>
            <p>
              Led by proprietor {SITE.proprietor}, {SITE.name} approaches every Jubilee Hills property with detailed on-site measurement—checking frame depths, soffit beams, and railing materials so protection blends quietly into the home.
            </p>
          </div>

          <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { heading: "Wide Veranda SS316 Grills", copy: "Maintain unobstructed garden and skyline views across expansive living-room terraces." },
              { heading: "Indoor Duplex Stair Netting", copy: "Soft polymer mesh prevents toddler slips through wide designer railing openings." },
              { heading: "Pet-Friendly Terrace Screens", copy: "Four-edge tensioned netting allows indoor dogs and cats safe outdoor lounging." },
              { heading: "Discreet Utility Bird Mesh", copy: "Keep pigeons out of service passages and AC equipment alcoves." },
            ].map((item) => (
              <div key={item.heading} className="p-5 rounded-2xl border border-gray-200 bg-[#FAFAFA]">
                <h3 className="font-heading font-bold text-[#0B4F6C] text-base mb-1.5">{item.heading}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.copy}</p>
              </div>
            ))}
          </div>

          <div>
            <h2>Arrange a Private Measurement Visit</h2>
            <p>
              View full specifications for{" "}
              <Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">balcony invisible grills</Link>,{" "}
              <Link href="/window-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">window invisible grills</Link>, and{" "}
              <Link href="/children-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">children safety nets</Link>, or call {SITE.phoneDisplay} to schedule a survey.
            </p>
          </div>
        </div>
      }
    />
  );
}
