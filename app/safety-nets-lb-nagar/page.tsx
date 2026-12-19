import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { AREAS_CONFIRMED } from "@/lib/constants";
import LocationPageTemplate from "@/components/LocationPageTemplate";

export const metadata = buildMetadata({
  title: `Safety Nets in LB Nagar | ${SITE.name}`,
  description: `Balcony safety nets, pigeon barriers, and SS316 invisible grills fitted on site in LB Nagar, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-lb-nagar",
  noindex: !AREAS_CONFIRMED,
  keywords: [
    "safety nets in lb nagar",
    "balcony safety nets lb nagar",
    "pigeon nets lb nagar",
    "invisible grills lb nagar",
  ],
});

const faqs = [
  {
    question: "How quickly can a technician reach LB Nagar for balcony measurement?",
    answer: `LB Nagar sits right along our primary South-East corridor from Kharmanghat, so mobile survey visits are routinely scheduled within the same day or next available slot across LB Nagar lanes.`,
  },
  {
    question: "Should flats facing busy LB Nagar roads pick netting or invisible grills?",
    answer: `If dust exclusion for pigeons and zero obstruction are priorities, small-aperture HDPE netting blocks birds completely. Homeowners preferring thin vertical tensioned lines for open street views typically opt for SS316 invisible grills.`,
  },
  {
    question: "Can rooftop drying areas in LB Nagar be fitted with pulley hangers too?",
    answer: `Yes. Alongside balcony nets, our team installs multi-rod pulley ceiling hangers inside semi-covered sit-outs and utility passages in a single appointment.`,
  },
];

export default function LBNagarPage() {
  return (
    <LocationPageTemplate
      area="LB Nagar"
      slug="safety-nets-lb-nagar"
      heroEyebrow="South-East Hub · LB Nagar Corridor"
      heroHeading="Balcony Safety Nets & Invisible Grills in LB Nagar"
      heroSub={`Tailored fall protection, anti-bird enclosures, and marine-grade SS316 cables installed cleanly for residential blocks across LB Nagar.`}
      solutionsHeading="Safety & Utility Options For LB Nagar Homes"
      ctaTitle="Book an LB Nagar Balcony Inspection"
      ctaSubtitle={`Reach ${SITE.name} on ${SITE.phoneDisplay} or message us photos on WhatsApp for transparent square-foot estimates.`}
      imageSrc="/images/amj-pigeon-safety-net-hyderabad-2.webp"
      imageAlt="Neatly tensioned balcony safety netting guarding an urban apartment facade in LB Nagar"
      faqs={faqs}
      content={
        <div className="space-y-8 text-[#4B5563] text-base leading-relaxed">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Practical Balcony &amp; Bird Screening for LB Nagar Apartments
            </h2>
            <p>
              Residential neighborhoods around LB Nagar combine multi-storey apartments near arterial transit corridors with quiet interior residential colonies. Apartments facing bustling junctions often experience constant pigeon roosting over air-conditioner brackets and utility ledges, while elevated floors require reliable barriers for active toddlers and indoor cats.
            </p>
            <p>
              Dispatched quickly from our nearby Kharmanghat base within the 50 km Hyderabad zone, {SITE.name} arrives with dedicated fasteners suitable for painted RCC beams, plaster reveals, and powder-coated railings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-[#E8F3F6] border border-[#0B4F6C]/20 rounded-2xl p-6">
              <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
                UV Polymer &amp; Nylon Netting
              </h3>
              <ul className="space-y-2 text-sm text-[#1F2933]">
                <li>&bull; Knotted construction sized for balcony safety and pigeon exclusion</li>
                <li>&bull; Taut perimeter steel-wire borders so winds do not loosen corners</li>
                <li>&bull; Low-profile translucent tone that blends behind facade paint</li>
              </ul>
            </div>
            <div className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-6">
              <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
                SS316 Invisible Cable Grills
              </h3>
              <ul className="space-y-2 text-sm text-[#4B5563]">
                <li>&bull; 2-inch cable intervals fitted inside powder-coated aluminum tracks</li>
                <li>&bull; Cross-stiffener lines available on tall sit-outs to prevent wire spreading</li>
                <li>&bull; Rust-resistant stainless steel rated for humid monsoon balconies</li>
              </ul>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              What Shapes Quote Estimates in LB Nagar
            </h2>
            <p className="text-sm text-[#4B5563]">
              Every installation quote is computed directly from on-site geometry rather than blind guesswork: total square footage across open faces, choice between nylon netting and SS316 invisible wires, wall drilling access around glass or granite coping, and add-on bird spikes for exposed ledges.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold">
              <Link href="/pigeon-safety-nets" className="px-3 py-1.5 rounded-lg bg-[#E8F3F6] text-[#0B4F6C] hover:underline">Pigeon Safety Nets</Link>
              <Link href="/balcony-safety-nets" className="px-3 py-1.5 rounded-lg bg-[#E8F3F6] text-[#0B4F6C] hover:underline">Balcony Safety Nets</Link>
              <Link href="/window-invisible-grills" className="px-3 py-1.5 rounded-lg bg-[#E8F3F6] text-[#0B4F6C] hover:underline">Window Invisible Grills</Link>
              <Link href="/pigeon-bird-spikes" className="px-3 py-1.5 rounded-lg bg-[#E8F3F6] text-[#0B4F6C] hover:underline">Anti-Bird Spikes</Link>
            </div>
          </div>

          <p className="text-sm text-[#4B5563]">
            Looking at adjacent areas? Compare our coverage in{" "}
            <Link href="/safety-nets-kharmanghat" className="text-[#0B4F6C] font-bold hover:underline">Kharmanghat</Link>,{" "}
            <Link href="/safety-nets-nagole" className="text-[#0B4F6C] font-bold hover:underline">Nagole</Link>, and{" "}
            <Link href="/safety-nets-vanasthalipuram" className="text-[#0B4F6C] font-bold hover:underline">Vanasthalipuram</Link>, or{" "}
            <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">request a callback from {SITE.proprietor}</Link>.
          </p>
        </div>
      }
    />
  );
}
