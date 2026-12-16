import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Kokapet Balcony Nets & SS316 Grills | ${SITE.name}`,
  description: `Glass-railing-safe SS316 wires and UV polymer netting measured on site in Kokapet, ${SITE.city}. Dial ${SITE.phoneDisplay}.`,
  path: "/safety-nets-kokapet",
  noindex: true,
  keywords: ["kokapet balcony netting", "kokapet ss316 wire grills", "amj safety net kokapet"],
});

const faqs = [
  {
    question: "Where do anchors sit when a Kokapet balcony has tempered glass panels?",
    answer:
      "Fasteners are always placed into concrete floor curbs, structural side pillars, and overhead RCC soffits—never drilled through toughened glass.",
  },
  {
    question: "Can tall panoramic bedroom windows in Kokapet stay unobstructed?",
    answer:
      "Yes. Slender coated SS316 strands mounted in slim edge channels keep full-height glass bays bright while adding reliable fall protection.",
  },
];

export default function KokapetPage() {
  return (
    <LocationPageTemplate
      area="Kokapet"
      slug="safety-nets-kokapet"
      heroHeading="Glass-Safe Balcony Nets & Invisible Grills in Kokapet"
      heroSub={`Structural concrete anchoring for elevated towers and modern apartments across Kokapet, ${SITE.city}.`}
      imageSrc="/images/amj-window-invisible-grill-hyderabad-3.webp"
      imageAlt="Tall apartment window safeguarded with slender vertical SS316 wires"
      imagePosition="object-[50%_26%]"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Respecting Tempered Glass &amp; RCC Framing in Kokapet</h2>
            <p>
              Modern apartments across Kokapet frequently pair frameless or semi-framed glass balustrades with tall sliding glass doors. While lower glass sheets provide an initial barrier, the open upper gap exposes families to breezy upper-floor drafts, curious toddlers climbing chairs, and pigeons entering utility corners.
            </p>
            <p>
              {SITE.name} never clamps hardware onto glass panes. Instead, proprietor {SITE.proprietor} and our measuring team trace structural concrete lintels, column edges, and solid floor sills so every eyelet or aluminum track sits securely in load-bearing masonry.
            </p>
            <p>
              High-floor residents in Kokapet also ask about wind vibration and sliding mosquito-mesh clearance. Our technician checks exact track depth on three-track UPVC windows and measures overhead concrete soffit reach beyond false ceilings so finished SS316 wires or UV-treated nets remain rigid throughout seasonal storms.
            </p>
          </div>

          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              Pre-Fitment Survey Checks in Kokapet
            </h2>
            <ul className="space-y-2 text-sm text-[#1F2933]">
              <li>1. Measure shutter clearance between sliding tracks and outer window reveals.</li>
              <li>2. Verify solid ceiling concrete depth past decorative false-ceiling boards.</li>
              <li>3. Match low-visibility nylon mesh or coated SS316 cables to society elevation rules.</li>
            </ul>
          </div>

          <div>
            <h2>Related Solutions</h2>
            <p>
              Compare{" "}
              <Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">balcony SS316 grills</Link>,{" "}
              <Link href="/window-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">window SS316 grills</Link>, and{" "}
              <Link href="/balcony-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">balcony polymer nets</Link>{" "}
              before booking a visit in Kokapet.
            </p>
          </div>
        </div>
      }
    />
  );
}
