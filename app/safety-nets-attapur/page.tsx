import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { AREAS_CONFIRMED } from "@/lib/constants";
import LocationPageTemplate from "@/components/LocationPageTemplate";

export const metadata = buildMetadata({
  title: `Safety Nets in Attapur | ${SITE.name}`,
  description: `Pigeon nets, pet enclosures, balcony safety nets & window invisible grills in Attapur, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-attapur",
  noindex: !AREAS_CONFIRMED,
  keywords: [
    "safety nets attapur",
    "pigeon nets attapur",
    "balcony safety nets attapur",
    "invisible grills attapur",
  ],
});

const faqs = [
  {
    question: "Can west-facing balconies in Attapur use sun-resistant safety netting?",
    answer: `Yes. For balconies in Attapur receiving strong afternoon sunlight, we supply UV-stabilized knotted HDPE cords engineered to resist rapid brittleness compared to indoor nylon strings.`,
  },
  {
    question: "Is small-mesh pet netting strong enough for energetic cats on Attapur flats?",
    answer: `Yes. Our tight-aperture knotted pet safety mesh keeps paws and small heads from squeezing through railing gaps while preventing climbing damage when tensioned properly.`,
  },
  {
    question: "Can invisible grills be combined with mosquito mesh sliders in Attapur bedrooms?",
    answer: `Yes. Window invisible grill frames are mounted outside the sliding window channel with clear hand space so mosquito screens still slide smoothly.`,
  },
];

export default function AttapurPage() {
  return (
    <LocationPageTemplate
      area="Attapur"
      slug="safety-nets-attapur"
      heroEyebrow="South-West Corridor · Attapur"
      heroHeading="Pigeon, Pet & Balcony Safety Nets in Attapur"
      heroSub={`Weather-resistant HDPE safety netting and marine-grade SS316 invisible window cables fitted on site for apartments and villas across Attapur.`}
      solutionsHeading="Safety Fittings For Attapur Homes"
      ctaTitle="Request an On-Site Quote in Attapur"
      ctaSubtitle={`Call ${SITE.phoneDisplay} or send window and balcony dimensions via WhatsApp for an accurate estimate.`}
      imageSrc="/images/amj-pet-safety-net-hyderabad-1.webp"
      imageAlt="Fine knotted pet and pigeon safety netting mounted cleanly on a balcony frame in Attapur"
      faqs={faqs}
      content={
        <div className="space-y-8 text-[#4B5563] text-base leading-relaxed">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Sun-Ready Netting &amp; Window Cables for Attapur Apartments
            </h2>
            <p>
              Attapur spans busy apartment clusters along inner ring connections as well as quieter multi-floor residential pockets stretching westward. Residents frequently balance three everyday needs: stopping persistent pigeons along open sit-outs, pet-proofing deep balcony railings, and keeping wide bedroom sliders breeze-friendly without adding obstructive metal bars.
            </p>
            <p>
              Within our 50 km Kharmanghat service radius across Greater Hyderabad, {SITE.name} sends trained fitters to Attapur with material swatches so homeowners pick exact cord gauge, knot size, and finish before work begins.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Matching Each Attapur Opening to the Right Hardware
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#FAFAFA] border border-gray-200 rounded-2xl">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B4F6C]">Sun Exposure</span>
                <h3 className="font-heading text-base font-bold text-[#1F2933] mt-1 mb-2">UV-Stabilized Balcony Mesh</h3>
                <p className="text-sm text-[#4B5563]">
                  Formulated to endure hot afternoon glare across south and west walls without drying out prematurely.
                </p>
              </div>
              <div className="p-5 bg-[#FAFAFA] border border-gray-200 rounded-2xl">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B4F6C]">Indoor Pets</span>
                <h3 className="font-heading text-base font-bold text-[#1F2933] mt-1 mb-2">Cat &amp; Small-Dog Net Barriers</h3>
                <p className="text-sm text-[#4B5563]">
                  Tightly anchored down to floor skirting boards so clever pets cannot nose underneath balcony rails.
                </p>
              </div>
              <div className="p-5 bg-[#FAFAFA] border border-gray-200 rounded-2xl">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B4F6C]">Bedrooms</span>
                <h3 className="font-heading text-base font-bold text-[#1F2933] mt-1 mb-2">Mosquito-Track Compatible Grills</h3>
                <p className="text-sm text-[#4B5563]">
                  Thin 2mm SS316 vertical cables fitted outward of glass tracks without interfering with curtain rods.
                </p>
              </div>
              <div className="p-5 bg-[#FAFAFA] border border-gray-200 rounded-2xl">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B4F6C]">Utility &amp; AC</span>
                <h3 className="font-heading text-base font-bold text-[#1F2933] mt-1 mb-2">Bird Exclusion &amp; Ledge Spikes</h3>
                <p className="text-sm text-[#4B5563]">
                  Keep pigeons out of washing corners and stop roosting atop outdoor split-AC condensers.
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-[#4B5563]">
            Explore detailed product pages for{" "}
            <Link href="/pet-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Pet Safety Nets</Link>,{" "}
            <Link href="/pigeon-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Pigeon Safety Nets</Link>,{" "}
            <Link href="/window-invisible-grills" className="text-[#0B4F6C] font-bold hover:underline">Window Invisible Grills</Link>, and{" "}
            <Link href="/ceiling-cloth-hangers" className="text-[#0B4F6C] font-bold hover:underline">Ceiling Cloth Hangers</Link>. Nearby corridors served:{" "}
            <Link href="/safety-nets-banjara-hills" className="text-[#0B4F6C] font-bold hover:underline">Banjara Hills</Link>,{" "}
            <Link href="/safety-nets-manikonda" className="text-[#0B4F6C] font-bold hover:underline">Manikonda</Link>, and{" "}
            <Link href="/safety-nets-kharmanghat" className="text-[#0B4F6C] font-bold hover:underline">Kharmanghat</Link>, or{" "}
            <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">schedule a visit online</Link>.
          </p>
        </div>
      }
    />
  );
}
