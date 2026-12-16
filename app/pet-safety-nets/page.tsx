import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Pet Safety Nets in ${SITE.city} | ${SITE.name}`,
  description: `Pet safety nets in ${SITE.city} for indoor cats and dogs. Four-edge sealed balcony enclosures measured on site. Call ${SITE.phoneDisplay}.`,
  path: "/pet-safety-nets",
  keywords: [
    "pet safety nets in hyderabad",
    "cat safety net for balcony hyderabad",
    "dog balcony safety netting",
    "heavy duty pet mesh hyderabad",
  ],
});

const faqs = [
  {
    question: "How do pet safety nets prevent cats from slipping out at the bottom or corners?",
    answer:
      "We lace all four edges—bottom rail, side walls, and upper ceiling—using tight border rope anchored closely into solid masonry or framing so no corner gaps remain.",
  },
  {
    question: "Which mesh option works best for playful cats or small dogs?",
    answer:
      "Thicker braided HDPE or heavy-gauge nylon netting resists pawing and climbing better than ultra-thin bird mesh. We bring sample strands to your home so you can feel the thickness firsthand.",
  },
  {
    question: "Can window openings also be covered alongside the main balcony?",
    answer:
      "Yes. Utility doors, bedroom sliding windows, and ventilation shafts can all be measured and netted during the same home visit.",
  },
  {
    question: "What determines the cost of a pet balcony enclosure?",
    answer:
      "Pricing varies by measured balcony and window area, heavier twine gauge selection, closer anchor hook spacing along base slabs, and corner turns.",
  },
  {
    question: "How do you maintain pet safety nets after installation?",
    answer:
      "Rinse outdoor dust with plain water, trim pet claws regularly to minimize snagging, and inspect bottom tie-downs monthly to ensure zero slack.",
  },
];

export default function PetSafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Pet Safety Nets"
      slug="pet-safety-nets"
      heroHeadline={`Pet Safety Nets in ${SITE.city}`}
      heroSub={`Give indoor cats and small dogs safe balcony air across ${SITE.serviceRegion} with four-edge sealed heavy polymer netting.`}
      imagePath="/images/amj-pet-safety-net-hyderabad-1.webp"
      imageAlt="Full-height braided balcony safety net enclosing open railings for indoor pets"
      relatedServices={[
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Children Safety Nets", slug: "children-safety-nets" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
        { title: "Window Invisible Grills", slug: "window-invisible-grills" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Pet Safety Nets Do &amp; Where They Suit</h2>
            <p>
              Indoor cats instinctively perch on high ledges to watch birds, while small dogs squeeze easily through wide balcony bars. Pet owners across{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-manikonda" className="text-[#0B4F6C] font-semibold hover:underline">Manikonda</Link>,{" "}
              <Link href="/safety-nets-banjara-hills" className="text-[#0B4F6C] font-semibold hover:underline">Banjara Hills</Link>, and{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#0B4F6C] font-semibold hover:underline">Kukatpally</Link>{" "}
              need tighter base sealing and heavier twine than basic pigeon nets offer.
            </p>
          </div>

          <div>
            <h2>Twine &amp; Aperture Variants</h2>
            <h3>Heavy Braided HDPE Pet Mesh</h3>
            <p>
              Thick UV-stabilized strands built to resist scratching and leaning along sunny balconies and villa terraces.
            </p>
            <h3>Close-Aperture Nylon Mesh</h3>
            <p>
              Smaller square spacing designed for kittens and toy dog breeds so paws and heads cannot push through gaps.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> We check rail-bottom gaps, side gaps beside glass panels, and bedroom windows on site.</li>
              <li><strong>Quote:</strong> You review physical cord samples and receive an itemized quote based on area and heavier twine grade.</li>
              <li><strong>Fit:</strong> Hooks are anchored closely along floor curbs, side reveals, and overhead RCC slabs, then laced continuously with thick perimeter cord.</li>
              <li><strong>Check:</strong> We verify every corner and bottom seam together before concluding the visit.</li>
            </ol>
          </div>

          <div>
            <h2>Factors Affecting Price &amp; Maintenance</h2>
            <p>
              Total estimate ranges depend on total covered sq.ft across balconies and windows, heavier pet-grade cord thickness, closer hook spacing along the base rail, and L-shaped geometry.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Wash dust off with plain water, check bottom border cord tension every few weeks, and discourage active chewing on tie knots.
            </p>
          </div>

          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose">
            <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
              Compare Pet-Grade Samples in Person
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Call{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.phoneDisplay}</a>{" "}
              or{" "}
              <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.secondaryPhoneDisplay}</a>, explore{" "}
              <Link href="/areas" className="text-[#0B4F6C] font-bold hover:underline">{SITE.city} areas</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">book a home visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
