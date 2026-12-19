import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { AREAS_CONFIRMED } from "@/lib/constants";
import LocationPageTemplate from "@/components/LocationPageTemplate";

export const metadata = buildMetadata({
  title: `Safety Nets in Kharmanghat | ${SITE.name}`,
  description: `Home base dispatch for balcony safety nets, invisible grills, pigeon mesh, and cloth hangers in Kharmanghat, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-kharmanghat",
  noindex: !AREAS_CONFIRMED,
  keywords: [
    "safety nets in kharmanghat",
    "balcony safety nets kharmanghat",
    "invisible grills kharmanghat",
    "pigeon safety nets kharmanghat",
  ],
});

const faqs = [
  {
    question: "Does AMJ Safety Net operate a mobile team directly from Kharmanghat?",
    answer: `Yes. Kharmanghat is our primary dispatch base in South-East ${SITE.city}, from where ${SITE.name} technicians travel out across roughly a 50 km radius for measurements and installations.`,
  },
  {
    question: "Which residential fittings are requested most around Kharmanghat?",
    answer: `Homeowners across Kharmanghat regularly book balcony fall-prevention nets, utility pigeon barriers, SS316 window invisible grills, and pulley ceiling cloth hangers for both independent floors and multi-storey flats.`,
  },
  {
    question: "Can we inspect sample cords and stainless cables during the site visit?",
    answer: `Our installer brings HDPE knotted sample swatches, braided nylon pieces, and Teflon-sheathed SS316 steel wire samples to your doorstep in Kharmanghat so your family can compare thickness before ordering.`,
  },
  {
    question: "Are quotes finalized before drilling begins?",
    answer: `Yes. After measuring every span in square feet and inspecting concrete lintels or metal parapet walls, we share the exact estimate on the spot and start work only after you confirm.`,
  },
];

export default function KharmanghatPage() {
  return (
    <LocationPageTemplate
      area="Kharmanghat"
      slug="safety-nets-kharmanghat"
      heroEyebrow="Kharmanghat Home Corridor · ~50 km Coverage"
      heroHeading="Safety Nets & Invisible Grills in Kharmanghat, Hyderabad"
      heroSub={`Direct measurement and installation across Kharmanghat—the central dispatch hub from which ${SITE.name} serves households within an approximate 50 km radius.`}
      solutionsHeading="Popular Installations Around Kharmanghat"
      ctaTitle="Schedule a Measurement in Kharmanghat"
      ctaSubtitle={`Call ${SITE.phoneDisplay} or send balcony photographs on WhatsApp for a same-day survey slot in Kharmanghat.`}
      imageSrc="/images/amj-balcony-safety-net-hyderabad-3.webp"
      imageAlt="Tensioned balcony safety netting fitted across a residential corridor in Kharmanghat"
      faqs={faqs}
      content={
        <div className="space-y-8 text-[#4B5563] text-base leading-relaxed">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Home-Base Protection Across Kharmanghat Residential Lanes
            </h2>
            <p>
              Kharmanghat blends established independent houses, G+4 apartment blocks, and newly completed family residences along inner neighborhood roads. Because {SITE.name} dispatches technicians directly from Kharmanghat across an approximate 50 km Greater Hyderabad radius, homeowners here enjoy rapid site visits for measurements, sample inspections, and single-day rigging.
            </p>
            <p>
              Balconies facing main roads and open cross-streets in Kharmanghat frequently need dual protection: secure perimeter barriers for young children or indoor pets alongside clean bird exclusion so utility ducts and AC ledges remain clear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-5">
              <h3 className="font-heading text-base font-extrabold text-[#1F2933] mb-2">Independent Floors</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Terrace parapets, external staircases, and front sit-out verandas rigged cleanly using UV-stabilized nylon mesh without darkening living spaces.
              </p>
            </div>
            <div className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-5">
              <h3 className="font-heading text-base font-extrabold text-[#1F2933] mb-2">Walk-Up Apartments</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Pigeon blocking around washing-machine alcoves, compressor ledges, and narrow ventilation shafts using perimeter stainless steel wire tensioning.
              </p>
            </div>
            <div className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-5">
              <h3 className="font-heading text-base font-extrabold text-[#1F2933] mb-2">Window Sightlines</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Slim SS316 marine-grade invisible grill cables mounted vertically or horizontally for bedrooms and sliding French openings needing unobstructed ventilation.
              </p>
            </div>
          </div>

          <div className="bg-[#E8F3F6] border border-[#0B4F6C]/20 rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              How Each Kharmanghat Installation Moves Step by Step
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#1F2933]">
              <li className="bg-white rounded-xl p-4 border border-gray-200/80">
                <strong className="text-[#0B4F6C] block mb-1">1. Physical Span Survey</strong>
                Exact width and height measurements across straight, recessed, or chamfered openings.
              </li>
              <li className="bg-white rounded-xl p-4 border border-gray-200/80">
                <strong className="text-[#0B4F6C] block mb-1">2. Written Cost Breakdown</strong>
                Transparent quote calculated strictly on net area, chosen twine/wire gauge, and anchor surface.
              </li>
              <li className="bg-white rounded-xl p-4 border border-gray-200/80">
                <strong className="text-[#0B4F6C] block mb-1">3. Neatly Spaced Anchors</strong>
                Weather-sealed wall plugs, SS hooks, and perimeter wire threading pulled square with zero sag.
              </li>
              <li className="bg-white rounded-xl p-4 border border-gray-200/80">
                <strong className="text-[#0B4F6C] block mb-1">4. Pull &amp; Gap Walkthrough</strong>
                Hand-pressure checks along every border, corner tie-off, and handrail junction before completion.
              </li>
            </ol>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Core Services &amp; Nearby Localities From Kharmanghat
            </h2>
            <p className="text-sm text-[#4B5563]">
              Explore dedicated specifications for{" "}
              <Link href="/balcony-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Balcony Safety Nets</Link>,{" "}
              <Link href="/children-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Children Safety Nets</Link>,{" "}
              <Link href="/pigeon-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Pigeon Safety Nets</Link>,{" "}
              <Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-bold hover:underline">Balcony Invisible Grills</Link>, and{" "}
              <Link href="/ceiling-cloth-hangers" className="text-[#0B4F6C] font-bold hover:underline">Ceiling Cloth Hangers</Link>. Our crews also visit adjacent corridors including{" "}
              <Link href="/safety-nets-lb-nagar" className="text-[#0B4F6C] font-bold hover:underline">LB Nagar</Link>,{" "}
              <Link href="/safety-nets-dilsukhnagar" className="text-[#0B4F6C] font-bold hover:underline">Dilsukhnagar</Link>, and{" "}
              <Link href="/safety-nets-vanasthalipuram" className="text-[#0B4F6C] font-bold hover:underline">Vanasthalipuram</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">request an on-site callback</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
