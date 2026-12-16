import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Madhapur | ${SITE.name}`,
  description: `Pigeon, balcony, child & pet safety nets and SS316 invisible grills in Madhapur, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-madhapur",
  noindex: true,
  keywords: ["safety nets madhapur", "pigeon nets madhapur", "invisible grills madhapur"],
});

const faqs = [
  {
    question: "Can pigeon nets in Madhapur cover AC outdoor units without blocking airflow?",
    answer:
      "Yes. Open-weave bird netting permits full warm-air discharge from split-AC condensers while preventing pigeons from roosting behind copper piping or on mounting brackets.",
  },
  {
    question: "Do technicians visit Madhapur apartments on weekends too?",
    answer: `Yes, call ${SITE.phoneDisplay} to check available measurement slots and align with your residential society's work-hour rules.`,
  },
];

export default function MadhapurPage() {
  return (
    <LocationPageTemplate
      area="Madhapur"
      slug="safety-nets-madhapur"
      heroHeading="Safety Nets & Invisible Grills in Madhapur"
      heroSub={`Clean anti-bird screens, family balcony netting, and slim SS316 window grills measured on site in Madhapur, ${SITE.city}.`}
      imageSrc="/images/amj-pigeon-safety-net-hyderabad-1.webp"
      imageAlt="Anti-bird netting protecting an apartment utility balcony and AC ledge"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Protecting Compact Balconies &amp; Utility Shafts in Madhapur</h2>
            <p>
              Residential apartments and mixed-use buildings across Madhapur frequently combine narrow utility wash balconies, recessed kitchen windows, and compact front sit-outs. Because neighboring buildings sit close together, pigeons look for sheltered ledges around washing machines and AC outdoor brackets, while upper-floor renters and homeowners need reliable child and pet barriers.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Madhapur Fitment Checklist
            </h2>
            <ol className="space-y-3">
              {[
                { title: "Pigeon Exclusion for Utility Corners", detail: "Zero-gap perimeter rope seals prevent birds from entering wash bays and drying areas while keeping airflow intact." },
                { title: "Window & Sit-Out Fall Barriers", detail: "Children safety nets and SS316 window invisible grills secure sliding frames without darkening compact bedrooms." },
                { title: "Clean Drill-and-Plug Mounting", detail: "Fasteners anchor cleanly into solid masonry reveals, minimizing disturbance in occupied apartments." },
              ].map((step, idx) => (
                <li key={step.title} className="flex gap-4 p-4 rounded-2xl bg-[#FAFAFA] border border-gray-200">
                  <span className="w-8 h-8 rounded-lg bg-[#0B4F6C] text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-bold text-[#1F2933] text-sm">{step.title}</p>
                    <p className="text-sm text-[#4B5563] mt-0.5">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2>Booking Your Survey in Madhapur</h2>
            <p>
              Share photos of your utility ledge or main balcony via WhatsApp or call {SITE.name} directly. Our technician visits Madhapur residences with physical netting and SS316 wire swatches so you can review{" "}
              <Link href="/pigeon-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">pigeon safety nets</Link>,{" "}
              <Link href="/children-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">children safety nets</Link>, and{" "}
              <Link href="/window-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">window invisible grills</Link>{" "}
              before scheduling installation.
            </p>
          </div>
        </div>
      }
    />
  );
}
