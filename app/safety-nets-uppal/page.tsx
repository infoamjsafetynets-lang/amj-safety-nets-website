import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Uppal | ${SITE.name}`,
  description: `Balcony, child, pet & pigeon safety nets and window invisible grills in Uppal, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-uppal",
  noindex: true,
  keywords: ["safety nets uppal", "balcony safety nets uppal", "pigeon nets uppal"],
});

const faqs = [
  {
    question: "Can utility balconies and main sit-outs in Uppal flats be netted in a single visit?",
    answer:
      "Yes. Most Uppal apartments have one main sit-out balcony plus a smaller kitchen utility area; both can be measured and fitted together cleanly.",
  },
  {
    question: "How do I check transparent vs. braided HDPE netting before installation in Uppal?",
    answer: `Book a free survey via ${SITE.phoneDisplay} or WhatsApp and our technician will bring sample coils to your home.`,
  },
];

export default function UppalPage() {
  return (
    <LocationPageTemplate
      area="Uppal"
      slug="safety-nets-uppal"
      heroHeading="Balcony, Pigeon & Window Safety Nets in Uppal"
      heroSub={`Measured safety netting and SS316 window invisible grills for residential flats and houses across Uppal, ${SITE.city}.`}
      imageSrc="/images/amj-balcony-safety-net-hyderabad-8.webp"
      imageAlt="Daylight view of knotted white balcony safety net anchored along apartment rail"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Everyday Balcony &amp; Utility Protection in Uppal</h2>
            <p>
              Residential apartments and independent floors across Uppal rely on open sit-out verandas and utility wash balconies for ventilation and laundry drying. Without a perimeter screen, pigeons quickly settle on ledges and AC brackets, while families with young kids worry about low railing bars and open sliding windows.
            </p>
            <p>
              {SITE.name} provides straightforward on-site measurement visits in Uppal—bringing sample nets and SS316 invisible grill wires directly to your residence so you can confirm material appearance and exact cost upfront.
            </p>
            <p>
              Our crew measures front balconies, recessed kitchen utility ducts, and bedroom window bays carefully, securing stainless eyelets into solid masonry and RCC ceiling beams rather than weak plaster. That way, cross-breeze and natural daylight remain welcome while everyday fall and bird hazards are kept outside.
            </p>
          </div>

          <div className="not-prose rounded-2xl bg-[#E8F3F6] p-6 border border-[#0B4F6C]/20 space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Quick Reference for Uppal Homeowners
            </h2>
            <ul className="list-disc pl-5 text-sm text-[#1F2933] space-y-1.5">
              <li>Free opening measurement before quoting—no phone guesswork.</li>
              <li>Stainless hooks fixed firmly into concrete soffits and solid masonry walls.</li>
              <li>Clean perimeter tensioning with zero loose corner gaps.</li>
              <li>Direct support from proprietor {SITE.proprietor} on {SITE.phoneDisplay} &amp; {SITE.secondaryPhoneDisplay}.</li>
            </ul>
          </div>

          <div>
            <h2>Popular Solutions in Uppal</h2>
            <p>
              Browse{" "}
              <Link href="/balcony-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">balcony safety nets</Link>,{" "}
              <Link href="/pigeon-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">pigeon safety nets</Link>,{" "}
              <Link href="/children-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">children safety nets</Link>, and{" "}
              <Link href="/window-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">window invisible grills</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
