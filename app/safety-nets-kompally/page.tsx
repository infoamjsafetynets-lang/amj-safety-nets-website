import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [CONFIRM WITH CLIENT] Proposed launch locality; remains noindex until confirmed.
export const metadata = buildMetadata({
  title: `Safety Nets in Kompally | ${SITE.name}`,
  description: `Balcony, child, pet & pigeon safety nets plus SS316 invisible grills in Kompally, ${SITE.city}. Call ${SITE.phoneDisplay}.`,
  path: "/safety-nets-kompally",
  noindex: true,
  keywords: ["safety nets kompally", "balcony safety nets kompally", "invisible grills kompally"],
});

const faqs = [
  {
    question: "Can gated villas and duplex homes in Kompally get custom balcony & terrace netting?",
    answer:
      "Yes. Larger villa balconies, open sit-outs, and upper terrace parapets are measured segment by segment so netting stays taut across wide spans.",
  },
  {
    question: "Do you bring both polymer net and SS316 invisible grill samples to Kompally?",
    answer:
      "Yes, our technician carries physical coils of nylon, HDPE, and coated SS316 cables during every Kompally home visit.",
  },
];

export default function KompallyPage() {
  return (
    <LocationPageTemplate
      area="Kompally"
      slug="safety-nets-kompally"
      heroHeading="Villa & Apartment Safety Nets in Kompally"
      heroSub={`Measured balcony netting, pet enclosures, pigeon barriers, and SS316 invisible grills in Kompally, ${SITE.city}.`}
      imageSrc="/images/amj-balcony-safety-net-hyderabad-5.webp"
      imageAlt="Wide residential terrace opening screened vertically with outdoor safety netting"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Securing Wide Terraces &amp; Villa Balconies in Kompally</h2>
            <p>
              Kompally is home to spacious gated villa layouts, duplex residences, and modern apartment communities with wide outdoor terraces. Open upper-floor decks bring fresh air, yet wide spans leave families looking for reliable child barriers, pet enclosures, and pigeon exclusion screens.
            </p>
            <p>
              Unlike compact flat balconies, villa terraces in Kompally often span wider widths without close side walls. {SITE.name} inspects parapet masonry height, pergola beams, and overhead concrete projections during your survey so stainless anchor points and perimeter tension ropes hold evenly without mid-span sag.
            </p>
            <p>
              Residents can combine heavy UV-treated HDPE netting on sunny back terraces with crisp SS316 invisible grills on front-facing bedroom balconies, all measured in one visit by {SITE.proprietor}.
            </p>
          </div>

          <div className="not-prose border-y border-gray-200 py-6 space-y-4">
            <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
              How Wide Villa Spans Are Handled
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-[#E8F3F6]">
                <p className="font-bold text-[#0B4F6C]">1. Span Segmentation</p>
                <p className="text-[#1F2933] mt-1">Long terrace runs are tensioned evenly with sturdy intermediate rope lines to avoid sagging.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200">
                <p className="font-bold text-[#1F2933]">2. UV-Rated HDPE</p>
                <p className="text-[#4B5563] mt-1">Sun-exposed decks benefit from UV-inhibited twisted HDPE twine built for outdoor weather.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200">
                <p className="font-bold text-[#1F2933]">3. Invisible Grill Option</p>
                <p className="text-[#4B5563] mt-1">Front-facing master balconies can use SS316 vertical wires for a crisp architectural finish.</p>
              </div>
            </div>
          </div>

          <div>
            <h2>Book a Kompally Home Visit</h2>
            <p>
              Compare{" "}
              <Link href="/balcony-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">balcony safety nets</Link>,{" "}
              <Link href="/pet-safety-nets" className="text-[#0B4F6C] font-semibold hover:underline">pet safety nets</Link>, and{" "}
              <Link href="/balcony-invisible-grills" className="text-[#0B4F6C] font-semibold hover:underline">balcony invisible grills</Link>{" "}
              at your doorstep by calling {SITE.phoneDisplay}.
            </p>
          </div>
        </div>
      }
    />
  );
}
