import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { AREAS_CONFIRMED } from "@/lib/constants";
import LocationPageTemplate from "@/components/LocationPageTemplate";

export const metadata = buildMetadata({
  title: `Safety Nets in Vanasthalipuram | ${SITE.name}`,
  description: `Child, pet & balcony safety nets plus invisible grills across Vanasthalipuram, ${SITE.city}. On-site measurement. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-vanasthalipuram",
  noindex: !AREAS_CONFIRMED,
  keywords: [
    "safety nets vanasthalipuram",
    "balcony safety nets vanasthalipuram",
    "invisible grills vanasthalipuram",
    "monkey safety nets vanasthalipuram",
  ],
});

const faqs = [
  {
    question: "Can heavy-duty netting deter monkeys around Vanasthalipuram homes near green patches?",
    answer: `Yes. For homes bordering tree lines and residential parks in Vanasthalipuram, we use thicker braided polyethylene monkey barrier netting anchored via closely pitched metal hooks so balconies cannot be pried open.`,
  },
  {
    question: "Are balcony nets removable if repainting is scheduled later?",
    answer: `Yes. Because perimeter wire loops attach to stainless J-hooks rather than permanent glue slabs, homeowners can unhook and re-hang nets cleanly after exterior painting.`,
  },
  {
    question: "Do you serve independent duplexes as well as apartment societies in Vanasthalipuram?",
    answer: `Yes, both residential apartments and multi-floor independent houses across Vanasthalipuram fall well within our Kharmanghat 50 km dispatch zone.`,
  },
];

export default function VanasthalipuramPage() {
  return (
    <LocationPageTemplate
      area="Vanasthalipuram"
      slug="safety-nets-vanasthalipuram"
      heroEyebrow="Eastern Residential Zone · Vanasthalipuram"
      heroHeading="Child, Monkey & Balcony Safety Nets in Vanasthalipuram"
      heroSub={`Dependable family balcony barriers, heavy-gauge animal enclosures, and clean invisible grills tailored for Vanasthalipuram houses and apartments.`}
      solutionsHeading="Protective Options Around Vanasthalipuram"
      ctaTitle="Get a Site Quote in Vanasthalipuram"
      ctaSubtitle={`Call ${SITE.phoneDisplay} or WhatsApp site photos to compare twine thicknesses and wire options with zero obligation.`}
      imageSrc="/images/amj-monkey-safety-net-hyderabad-1.webp"
      imageAlt="Heavy-duty braided safety netting installed across a multi-floor terrace opening in Vanasthalipuram"
      faqs={faqs}
      content={
        <div className="space-y-8 text-[#4B5563] text-base leading-relaxed">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1F2933] tracking-tight">
              Custom Enclosures for Tree-Lined Vanasthalipuram Neighborhoods
            </h2>
            <p>
              Vanasthalipuram pairs quiet residential avenues and independent duplexes with newer multi-floor apartment blocks. Homes close to wooded green belts frequently ask for reinforced protection not only against balcony falls and pigeons, but also against occasional troop movement by monkeys testing open verandas and rooftop clotheslines.
            </p>
            <p>
              Operating minutes away from Kharmanghat within our 50 km service circle, {SITE.name} evaluates whether standard child-grade netting, thick braided monkey barrier mesh, or marine-grade SS316 invisible grills matches each opening best.
            </p>
          </div>

          <div className="bg-[#E8F3F6] border border-[#0B4F6C]/20 rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Tailored Selection by Residential Opening
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-xl p-4 border border-gray-200/80">
                <h3 className="font-bold text-[#1F2933] mb-1">Open Terrace Parapets</h3>
                <p className="text-[#4B5563]">Thick UV-stabilized twine pulled tight across top overhangs to keep pets safe and block monkey entry.</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-200/80">
                <h3 className="font-bold text-[#1F2933] mb-1">Front Bedroom Windows</h3>
                <p className="text-[#4B5563]">Slim SS316 stainless steel wires placed at uniform 2-inch intervals for breeze without visual clutter.</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-200/80">
                <h3 className="font-bold text-[#1F2933] mb-1">Internal Duplex Stairwells</h3>
                <p className="text-[#4B5563]">Clear knotted vertical netting guarding open banisters where toddlers play upstairs.</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-200/80">
                <h3 className="font-bold text-[#1F2933] mb-1">Corner Utility Ducts</h3>
                <p className="text-[#4B5563]">Tightly bordered pigeon barriers stopping birds from nesting behind geysers and drain pipes.</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Maintenance Notes &amp; Related Pages
            </h2>
            <p className="text-sm text-[#4B5563]">
              Simple seasonal dust rinsing with water keeps both HDPE nets and Teflon-coated stainless wires clean without harsh scrubbing. Browse{" "}
              <Link href="/monkey-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Monkey Safety Nets</Link>,{" "}
              <Link href="/pet-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">Pet Safety Nets</Link>,{" "}
              <Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-bold hover:underline">Balcony Invisible Grills</Link>, and{" "}
              <Link href="/sports-nets" className="text-[#0B4F6C] font-bold hover:underline">Sports Nets</Link>, or view adjacent coverage in{" "}
              <Link href="/safety-nets-kharmanghat" className="text-[#0B4F6C] font-bold hover:underline">Kharmanghat</Link>,{" "}
              <Link href="/safety-nets-lb-nagar" className="text-[#0B4F6C] font-bold hover:underline">LB Nagar</Link>, and{" "}
              <Link href="/safety-nets-nagole" className="text-[#0B4F6C] font-bold hover:underline">Nagole</Link>.{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">Book your visit here</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
