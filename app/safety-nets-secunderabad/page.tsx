import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Secunderabad | ${SITE.name}`,
  description: `Balcony, pigeon, child & pet safety nets plus SS316 invisible grills in Secunderabad, ${SITE.state}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-secunderabad",
  noindex: true,
  keywords: ["safety nets secunderabad", "pigeon nets secunderabad", "balcony safety nets secunderabad"],
});

const faqs = [
  {
    question: "Can safety nets be installed on older concrete verandas and open grilles in Secunderabad?",
    answer:
      "Yes. Homes in Secunderabad often feature wide concrete verandas or traditional iron railings; we fit stainless hooks or custom border ropes cleanly across both styles.",
  },
  {
    question: "Do you cover utility balconies and open staircases in independent houses?",
    answer:
      "Yes. Both exterior verandas and indoor staircase railings can be measured and fitted during one scheduled visit.",
  },
  {
    question: "How quickly can a Secunderabad resident get an estimate?",
    answer: `Call ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay} to book a free site visit; an itemized quote is shared right after measuring.`,
  },
];

export default function SecunderabadPage() {
  return (
    <LocationPageTemplate
      area="Secunderabad"
      slug="safety-nets-secunderabad"
      heroHeading="Balcony, Pigeon & Child Safety Nets in Secunderabad"
      heroSub={`Reliable polymer netting and SS316 invisible grills measured on site for apartments and independent homes across Secunderabad.`}
      imageSrc="/images/amj-balcony-safety-net-hyderabad-7.webp"
      imageAlt="Weather-stabilized balcony safety netting fitted neatly across an apartment facade"
      imagePosition="object-[50%_28%]"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Adapting to Classic &amp; Modern Homes Across Secunderabad</h2>
            <p>
              Secunderabad neighborhoods bring together leafy independent bungalows, low-rise residential blocks, and newer multi-storey apartments. Mature tree cover around residential streets makes shaded verandas inviting—yet also brings frequent pigeon roosting on window sills, sit-outs, and overhead water-pipe ledges.
            </p>
            <p>
              {SITE.name} visits Secunderabad households with sample netting and SS316 stainless cable profiles to match older masonry, painted metal grilles, and modern UPVC frames alike. Before drilling a single anchor, our technician inspects mortar strength, cornice overhangs, and railing heights so every fastener sits in sound concrete or framing.
            </p>
            <p>
              Homeowners can protect upper sit-outs for kids and pets while keeping utility wash balconies free from feathers and droppings—all measured accurately during a single home visit.
            </p>
          </div>

          <div className="not-prose bg-[#FAFAFA] rounded-2xl p-6 border border-gray-200 space-y-4">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Popular Fitments in Secunderabad
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-bold text-[#0B4F6C]">Veranda &amp; Ledge Pigeon Screens</p>
                <p className="text-[#4B5563] mt-1">Keep birds from nesting above sit-out rafters, AC outdoor units, and wash corners.</p>
              </div>
              <div>
                <p className="font-bold text-[#0B4F6C]">Child &amp; Pet Perimeter Nets</p>
                <p className="text-[#4B5563] mt-1">Close wide bar gaps on upper-floor balconies and open duplex staircases cleanly.</p>
              </div>
            </div>
          </div>

          <div>
            <h2>Speak With Our Team</h2>
            <p>
              Explore{" "}
              <Link href="/pigeon-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">pigeon safety nets</Link>,{" "}
              <Link href="/balcony-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">balcony safety nets</Link>, and{" "}
              <Link href="/window-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">window invisible grills</Link>, or schedule a visit on our{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-semibold hover:underline">contact page</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
