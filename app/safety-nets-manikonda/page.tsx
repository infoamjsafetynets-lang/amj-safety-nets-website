import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Manikonda | ${SITE.name}`,
  description: `Pet, child, pigeon & balcony safety nets plus SS316 invisible grills in Manikonda, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-manikonda",
  noindex: true,
  keywords: ["safety nets manikonda", "pet safety nets manikonda", "balcony nets manikonda"],
});

const faqs = [
  {
    question: "Can angular or L-shaped balconies in Manikonda be enclosed seamlessly?",
    answer:
      "Yes. Corner turns and L-shaped verandas are measured segment by segment so border tension ropes follow every wall return without leaving triangular gaps.",
  },
  {
    question: "How tight is the bottom edge for indoor cats in Manikonda flats?",
    answer:
      "We secure the bottom border rope directly along the parapet rail or floor slab edge so curious cats and small dogs cannot push underneath.",
  },
];

export default function ManikondaPage() {
  return (
    <LocationPageTemplate
      area="Manikonda"
      slug="safety-nets-manikonda"
      heroHeading="Pet, Child & Balcony Safety Nets in Manikonda"
      heroSub={`Zero-gap balcony enclosures, pigeon netting, and SS316 invisible grills measured on site across Manikonda, ${SITE.city}.`}
      imageSrc="/images/amj-pet-safety-net-hyderabad-1.webp"
      imageAlt="Full-height braided polymer balcony net enclosure for indoor pets"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Custom Geometry for Manikonda Apartments &amp; Villas</h2>
            <p>
              Residential blocks across Manikonda frequently include L-shaped sit-outs, stepped terrace setbacks, and wide utility passages beside kitchen balconies. Standard rectangular panels rarely fit these angles without slack folds.
            </p>
            <p>
              {SITE.name} measures each vertical drop and corner return in person, cutting polymer mesh or aligning aluminum invisible grill tracks to hug the exact balcony perimeter. For homes with indoor cats or playful small dogs, we lace bottom borders tightly along floor slabs or base rails so curious paws cannot pry open gaps.
            </p>
            <p>
              Manikonda families also schedule combined visits covering bedroom sliding windows and utility AC condenser ledges, receiving clear written square-foot calculations before any drilling begins.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 not-prose">
            <div className="p-5 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/20">
              <h3 className="font-heading font-bold text-[#0B4F6C] text-base mb-1.5">
                Four-Edge Pet Sealing
              </h3>
              <p className="text-sm text-[#1F2933] leading-relaxed">
                Heavy polymer twine laced tightly across top, bottom, and vertical sides keeps indoor cats and small dogs safely inside balcony boundaries.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-gray-200">
              <h3 className="font-heading font-bold text-[#1F2933] text-base mb-1.5">
                Pigeon &amp; Window Options
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Pair balcony enclosures with anti-bird utility nets or slim SS316 window invisible grills during the same appointment.
              </p>
            </div>
          </div>

          <div>
            <h2>Book a Measurement Visit in Manikonda</h2>
            <p>
              Review{" "}
              <Link href="/pet-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">pet safety nets</Link>,{" "}
              <Link href="/children-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">children safety nets</Link>, and{" "}
              <Link href="/pigeon-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">pigeon safety nets</Link>, or call {SITE.proprietor} on{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-semibold hover:underline">{SITE.phoneDisplay}</a>.
            </p>
          </div>
        </div>
      }
    />
  );
}
