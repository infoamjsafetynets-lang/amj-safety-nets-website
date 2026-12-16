import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Miyapur | ${SITE.name}`,
  description: `Balcony, child, pet & pigeon safety nets plus SS316 invisible grills in Miyapur, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-miyapur",
  noindex: true,
  keywords: ["safety nets miyapur", "balcony safety nets miyapur", "invisible grills miyapur"],
});

const faqs = [
  {
    question: "Which netting holds up best against strong west-facing sun in Miyapur?",
    answer:
      "UV-stabilized braided HDPE netting is specifically chosen for sunny west-facing balconies in Miyapur because it resists premature brittleness under prolonged sunlight.",
  },
  {
    question: "Can pet nets and balcony nets be installed in rented Miyapur flats?",
    answer:
      "Yes. Clean perimeter anchors require only small drill holes in structural mortar or concrete framing, which can be patched easily if you move later.",
  },
  {
    question: "What phone numbers can Miyapur residents call for measurements?",
    answer: `Reach ${SITE.name} on ${SITE.phoneDisplay} (call or WhatsApp) or ${SITE.secondaryPhoneDisplay} to book an inspection visit.`,
  },
];

export default function MiyapurPage() {
  return (
    <LocationPageTemplate
      area="Miyapur"
      slug="safety-nets-miyapur"
      heroHeading="Balcony & Pet Safety Nets in Miyapur"
      heroSub={`Sun-resistant HDPE netting, transparent nylon mesh, and SS316 invisible grills fitted across Miyapur, ${SITE.city}.`}
      imageSrc="/images/amj-balcony-safety-net-hyderabad-3.webp"
      imageAlt="Upper-floor apartment balcony enclosed with fine copolymer safety netting"
      imagePosition="object-[50%_26%]"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Sun &amp; Wind Considerations for Miyapur Balconies</h2>
            <p>
              Expanding residential towers across Miyapur look out over open corridors where afternoon sun and seasonal winds test outdoor fittings. Lightweight, untreated cordage often weakens within months, leaving sagging corners.
            </p>
            <p>
              {SITE.name} brings UV-treated HDPE and high-clarity nylon sample coils to your doorstep in Miyapur so you can choose a grade matched to your balcony orientation and floor level. We inspect overhead RCC slabs, masonry corners, and sliding window sills in person before quoting any cost.
            </p>
            <p>
              Whether you live in an upper-floor corner unit needing child fall protection or a mid-floor flat looking to stop pigeons from nesting behind laundry machines, our team tensions every perimeter edge evenly for clean long-term alignment.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border-l-4 border-[#F26B5B] p-6 rounded-r-2xl not-prose space-y-2">
            <h3 className="font-heading text-lg font-extrabold text-[#1F2933]">
              Direct On-Site Inspection Without Guesswork
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Every Miyapur home visit includes width and soffit height measurement, railing surface check, and a clear itemized estimate before any hook or aluminum channel is fixed.
            </p>
          </div>

          <div>
            <h2>Solutions Available in Miyapur</h2>
            <p>
              Families and pet owners in Miyapur frequently combine{" "}
              <Link href="/balcony-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">balcony safety nets</Link>{" "}
              for sit-outs with{" "}
              <Link href="/pet-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">pet safety nets</Link>{" "}
              or{" "}
              <Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">balcony invisible grills</Link>{" "}
              for clear living-room views.
            </p>
          </div>
        </div>
      }
    />
  );
}
