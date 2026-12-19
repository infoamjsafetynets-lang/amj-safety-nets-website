import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { AREAS_CONFIRMED } from "@/lib/constants";
import LocationPageTemplate from "@/components/LocationPageTemplate";

export const metadata = buildMetadata({
  title: `Safety Nets in Sainikpuri | ${SITE.name}`,
  description: `Balcony safety nets, monkey barriers, bird spikes & SS316 invisible grills in Sainikpuri, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-sainikpuri",
  noindex: !AREAS_CONFIRMED,
  keywords: [
    "safety nets sainikpuri",
    "monkey safety nets sainikpuri",
    "invisible grills sainikpuri",
    "balcony nets sainikpuri",
  ],
});

const faqs = [
  {
    question: "What keeps balconies clear when garden trees overhang villas in Sainikpuri?",
    answer: `For wide verandas and lush residential lanes in Sainikpuri, heavy braided monkey nets block both climbing animals and falling branches, while ceiling-attached pigeon meshes keep terrace overhangs clean.`,
  },
  {
    question: "Can Sainikpuri row houses opt for invisible grills only on top balconies?",
    answer: `Yes. Many duplexes install SS316 invisible grills on main front facades to keep architecture crisp and use UV polymer safety nets around rear washing areas or garden courts.`,
  },
  {
    question: "Does AMJ Safety Net cover Sainikpuri within the 50 km Kharmanghat radius?",
    answer: `Yes. Sainikpuri and surrounding North-East neighborhoods lie squarely inside our Greater Hyderabad mobile service coverage dispatched from Kharmanghat.`,
  },
];

export default function SainikpuriPage() {
  return (
    <LocationPageTemplate
      area="Sainikpuri"
      slug="safety-nets-sainikpuri"
      heroEyebrow="North-East Residential Zone · Sainikpuri"
      heroHeading="Balcony Nets, Monkey Mesh & Invisible Grills in Sainikpuri"
      heroSub={`Tailored residential netting, thick animal barrier enclosures, and sleek SS316 wire grills installed on site for villas and flats across Sainikpuri.`}
      solutionsHeading="Villa & Apartment Protection Around Sainikpuri"
      ctaTitle="Arrange a Sainikpuri Site Survey"
      ctaSubtitle={`Dial ${SITE.phoneDisplay} to inspect net samples and receive a measured estimate for verandas, windows, or courtyards.`}
      imageSrc="/images/amj-window-invisible-grill-hyderabad-2.webp"
      imageAlt="Stainless SS316 window invisible grill cables keeping greenery views open in Sainikpuri"
      faqs={faqs}
      content={
        <div className="space-y-8 text-[#4B5563] text-base leading-relaxed">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Open-View Safety for Sainikpuri Villas, Plots &amp; Apartments
            </h2>
            <p>
              Sainikpuri stands out across North-East Hyderabad for wide tree-canopy plots, spacious duplex row houses, and mid-rise apartments designed around natural cross-ventilation. Homeowners here generally dislike heavy iron cages spoiling garden views, yet still face genuine risks from wide sit-out gaps, roosting pigeons, and persistent troop movement in leafy lanes.
            </p>
            <p>
              Operating across our 50 km Kharmanghat radius, {SITE.name} supplies clean, architectural fastening—blending marine-grade SS316 cable grills at front windows with heavy-strength netting over terraces and service yards.
            </p>
          </div>

          <div className="bg-[#E8F3F6] border border-[#0B4F6C]/20 rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Two-Zone Approach for Spacious Homes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-xl p-5 border border-gray-200/80 space-y-2">
                <h3 className="font-bold text-[#0B4F6C]">Front Verandas &amp; Master Bedrooms</h3>
                <p className="text-[#4B5563]">
                  Vertically strung SS316 invisible wires inside anodized aluminum profiles protect toddlers and pets while keeping wide tree views clean from inside and outside.
                </p>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-200/80 space-y-2">
                <h3 className="font-bold text-[#0B4F6C]">Side Gardens, Pergolas &amp; Parapets</h3>
                <p className="text-[#4B5563]">
                  Braided HDPE monkey barrier netting, polycarbonate bird spikes on boundary walls, and sports boundary netting for private turf corners.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Inspection, Quote Clarity &amp; Related Services
            </h2>
            <p>
              During the survey visit, our fitter verifies cornice strength on older concrete porches, spans out custom cable tracks cleanly around pergola steel, and shares an itemized measurement quote before touching a drill.
            </p>
            <p className="text-sm text-[#4B5563]">
              See service details for{" "}
              <Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-bold hover:underline">Balcony Invisible Grills</Link>,{" "}
              <Link href="/monkey-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Monkey Safety Nets</Link>,{" "}
              <Link href="/pigeon-bird-spikes" className="text-[#0B4F6C] font-bold hover:underline">Anti-Bird Spikes</Link>, and{" "}
              <Link href="/sports-nets" className="text-[#0B4F6C] font-bold hover:underline">Sports Nets</Link>. Nearby corridors:{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#0B4F6C] font-bold hover:underline">Secunderabad</Link>,{" "}
              <Link href="/safety-nets-kompally" className="text-[#0B4F6C] font-bold hover:underline">Kompally</Link>, and{" "}
              <Link href="/safety-nets-uppal" className="text-[#0B4F6C] font-bold hover:underline">Uppal</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">schedule a Sainikpuri visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
