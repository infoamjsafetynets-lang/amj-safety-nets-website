import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { AREAS_CONFIRMED } from "@/lib/constants";
import LocationPageTemplate from "@/components/LocationPageTemplate";

export const metadata = buildMetadata({
  title: `Safety Nets in Dilsukhnagar | ${SITE.name}`,
  description: `Custom-fit balcony nets, pigeon mesh, window invisible grills & cloth hangers across Dilsukhnagar, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-dilsukhnagar",
  noindex: !AREAS_CONFIRMED,
  keywords: [
    "safety nets dilsukhnagar",
    "pigeon safety nets dilsukhnagar",
    "balcony safety nets dilsukhnagar",
    "cloth hangers dilsukhnagar",
  ],
});

const faqs = [
  {
    question: "Can nets be fixed onto older apartment parapet walls in Dilsukhnagar?",
    answer: `Yes. For plastered brick parapets and mosaic railings common in established Dilsukhnagar blocks, our installers space heavy nylon wall anchors along solid structural lines rather than loose plaster edges.`,
  },
  {
    question: "Do you fit both bird netting and balcony cloth hangers together?",
    answer: `Frequently, yes. Many compact Dilsukhnagar flats install perimeter pigeon nets first and pair them with ceiling-hung pulley drying rods to keep narrow balcony floors clear.`,
  },
  {
    question: "How do I stop pigeons from sitting on narrow AC box ledges?",
    answer: `Where full netting isn't practical around front shopfronts or bedroom windows, blunt-tipped polycarbonate anti-bird spikes glued or screwed atop AC hoods prevent roosting cleanly.`,
  },
];

export default function DilsukhnagarPage() {
  return (
    <LocationPageTemplate
      area="Dilsukhnagar"
      slug="safety-nets-dilsukhnagar"
      heroEyebrow="Central-East Neighborhood · Dilsukhnagar"
      heroHeading="Safety Nets, Bird Spikes & Invisible Grills in Dilsukhnagar"
      heroSub={`Tailored residential enclosures and overhead drying solutions fitted cleanly for multi-floor flats and compact terraces across Dilsukhnagar.`}
      solutionsHeading="Space-Saving Installations in Dilsukhnagar"
      ctaTitle="Arrange a Free Dilsukhnagar Survey"
      ctaSubtitle={`Call ${SITE.phoneDisplay} to inspect net samples and measure your balcony or duct openings accurately.`}
      imageSrc="/images/amj-cloth-hanger-hyderabad-2.webp"
      imageAlt="Balcony ceiling cloth drying setup alongside protective screening in Dilsukhnagar"
      faqs={faqs}
      content={
        <div className="space-y-8 text-[#4B5563] text-base leading-relaxed">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Protecting Older Flats &amp; Compact Balconies Across Dilsukhnagar
            </h2>
            <p>
              Homes across Dilsukhnagar often feature closely spaced apartment buildings where interior lightwells, wash balconies, and front corridors are especially prone to pigeon accumulation. Simultaneously, families raising children or looking after elderly parents need dependable barriers without boxing in natural daylight.
            </p>
            <p>
              Travelling straight from nearby Kharmanghat inside our 50 km Hyderabad operating zone, {SITE.name} evaluates plaster stability, metal grille spacing, and ceiling beam layout before recommending a fastener scheme.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Common Fitting Scenarios in Dilsukhnagar Buildings
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-[#0B4F6C]">
                    <th className="py-2.5 pr-4 font-extrabold">Flat Area</th>
                    <th className="py-2.5 pr-4 font-extrabold">Typical Issue</th>
                    <th className="py-2.5 font-extrabold">Recommended Solution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200/80 text-[#4B5563]">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#1F2933]">Wash Utility</td>
                    <td className="py-3 pr-4">Birds entering around sink &amp; pipe shafts</td>
                    <td className="py-3">Fine pigeon mesh + stainless perimeter wire</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#1F2933]">Main Sit-Out</td>
                    <td className="py-3 pr-4">Floor clutter &amp; child railing height concerns</td>
                    <td className="py-3">Balcony safety net + ceiling pulley cloth rods</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#1F2933]">Bedroom Window</td>
                    <td className="py-3 pr-4">Wide sliding glass without heavy iron bars</td>
                    <td className="py-3">2-inch spaced SS316 invisible window cables</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#1F2933]">AC Parapet</td>
                    <td className="py-3 pr-4">Daily pigeon droppings atop compressor units</td>
                    <td className="py-3">Polycarbonate base anti-bird spike strips</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Measurement to Handover Without Guesswork
            </h2>
            <p>
              Our field technician measures each elevation individually, explains cord thickness options, confirms the final cost prior to drilling, cleans wall dust after anchor placement, and tests net tension across every edge.
            </p>
            <p className="text-sm">
              View detailed guides for{" "}
              <Link href="/ceiling-cloth-hangers" className="text-[#0B4F6C] font-bold hover:underline">Ceiling Cloth Hangers</Link>,{" "}
              <Link href="/duct-area-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Duct Area Safety Nets</Link>,{" "}
              <Link href="/pigeon-bird-spikes" className="text-[#0B4F6C] font-bold hover:underline">Anti-Bird Spikes</Link>, and{" "}
              <Link href="/children-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Children Safety Nets</Link>. Neighboring pages:{" "}
              <Link href="/safety-nets-kharmanghat" className="text-[#0B4F6C] font-bold hover:underline">Kharmanghat</Link>,{" "}
              <Link href="/safety-nets-lb-nagar" className="text-[#0B4F6C] font-bold hover:underline">LB Nagar</Link>, and{" "}
              <Link href="/safety-nets-attapur" className="text-[#0B4F6C] font-bold hover:underline">Attapur</Link>. Ready to schedule?{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">Book a visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
