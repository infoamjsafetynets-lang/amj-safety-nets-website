import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Pigeon Safety Nets in ${SITE.city} | ${SITE.name}`,
  description: `Pigeon safety nets in ${SITE.city} for balconies, utility shafts & AC ledges. Humane bird netting by ${SITE.name}. Call ${SITE.phoneDisplay}.`,
  path: "/pigeon-safety-nets",
  keywords: [
    "pigeon safety nets in hyderabad",
    "anti bird net hyderabad",
    "pigeon net for balcony hyderabad",
    "ac ledge bird netting",
  ],
});

const faqs = [
  {
    question: "Do pigeon safety nets block air circulation around split-AC outdoor units?",
    answer:
      "No. Open-weave bird mesh allows full exhaust airflow from AC condensers while blocking pigeons from perching behind pipes or nesting on brackets.",
  },
  {
    question: "Can utility duct shafts and open wash balconies be covered completely?",
    answer:
      "Yes. We fit continuous zero-gap netting across utility verandas, vertical service ducts, and recessed window alcoves where pigeons typically roost.",
  },
  {
    question: "What factors affect the estimate for pigeon netting?",
    answer:
      "Estimates vary by total open height and width, height access around vertical shafts or AC ledges, chosen twine gauge, and edge pipe cutouts.",
  },
  {
    question: "Are pigeon nets harmful to birds?",
    answer:
      "Properly tensioned pigeon netting acts as a humane physical screen that keeps birds outside your balcony without trapping or injuring them.",
  },
  {
    question: "How do I clean feathers or dust off utility bird netting?",
    answer:
      "Brush off dry dust lightly with a soft broom or rinse accessible sections gently with plain water while checking perimeter hooks for zero gaps.",
  },
];

export default function PigeonSafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Pigeon Safety Nets"
      slug="pigeon-safety-nets"
      heroHeadline={`Pigeon Safety Nets in ${SITE.city}`}
      heroSub={`Stop pigeon nesting, feathers, and droppings across ${SITE.serviceRegion} without blocking utility airflow or daylight.`}
      imagePath="/images/amj-pigeon-safety-net-hyderabad-1.webp"
      imageAlt="Low-visibility anti-bird netting shielding an apartment utility corner and AC unit ledge"
      relatedServices={[
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Window Invisible Grills", slug: "window-invisible-grills" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Pigeon Safety Nets Do &amp; Where They Suit</h2>
            <p>
              Pigeons readily settle behind washing machines, on top of split-AC compressors, and inside vertical ventilation shafts across{" "}
              <Link href="/safety-nets-madhapur" className="text-[#0B4F6C] font-semibold hover:underline">Madhapur</Link>,{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#0B4F6C] font-semibold hover:underline">Kukatpally</Link>,{" "}
              <Link href="/safety-nets-uppal" className="text-[#0B4F6C] font-semibold hover:underline">Uppal</Link>, and{" "}
              <Link href="/safety-nets-kompally" className="text-[#0B4F6C] font-semibold hover:underline">Kompally</Link>. Once nesting starts, feathers and droppings clog drains and dirty laundry spaces.
            </p>
            <p>
              {SITE.name} encloses open sit-outs, wash areas, and AC alcoves with taut anti-bird netting so pigeons stay out while ventilation remains unaffected.
            </p>
          </div>

          <div>
            <h2>Mesh &amp; Placement Variants</h2>
            <h3>Fine-Aperture Monofilament Bird Net</h3>
            <p>
              Light-colored thin nylon mesh suited for front balconies where minimal visual impact matters most.
            </p>
            <h3>Heavy UV-Stabilized HDPE Utility &amp; Duct Net</h3>
            <p>
              Durable twisted polymer twine fitted across sunny wash balconies, vertical service ducts, and exterior AC pockets.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> We inspect AC pipe exits, drain cutouts, and overhead beams on site to map zero-gap boundaries.</li>
              <li><strong>Quote:</strong> You receive a clear written breakdown covering measured surface area and material thickness.</li>
              <li><strong>Fit:</strong> Anchors sit into concrete and masonry walls with continuous perimeter lacing around pipes and ledges.</li>
              <li><strong>Check:</strong> We check every corner seam and pipe cutout together with you to leave zero entry gaps for birds.</li>
            </ol>
          </div>

          <div>
            <h2>Cost Factors &amp; Routine Maintenance</h2>
            <p>
              Quotation ranges depend on open square footage, multi-bay or vertical shaft reach, chosen twine thickness, and cutouts around plumbing or AC copper lines.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Sweep away dry feathers or rinse lightly with plain water. Check edge ties beside AC pipes after servicing visits so technicians leave no accidental gaps.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Pigeon &amp; Duct Netting Examples
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  src: "/images/amj-pigeon-safety-net-hyderabad-2.webp",
                  label: "Utility Veranda Screen",
                  alt: "Fine bird-blocking net stretched cleanly across an open utility balcony",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-duct-safety-net-hyderabad-1.webp",
                  label: "Vertical Duct Coverage",
                  alt: "Multi-floor apartment vertical duct shaft enclosed with pigeon netting",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-building-safety-net-hyderabad-1.webp",
                  label: "Exterior Facade Net",
                  alt: "Apartment exterior elevation shielded against pigeons with continuous netting",
                  pos: "object-[50%_26%]",
                },
              ].map((photo) => (
                <div key={photo.src} className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs">
                  <div className="relative aspect-[4/3] w-full bg-[#E8F3F6]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className={`object-cover ${photo.pos}`}
                      loading="lazy"
                    />
                  </div>
                  <p className="px-3.5 py-2.5 text-xs font-bold text-[#1F2933]">{photo.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm">
            View{" "}
            <Link href="/areas" className="text-[#0B4F6C] font-semibold hover:underline">all {SITE.city} service areas</Link>{" "}
            or{" "}
            <Link href="/contact#quote-form" className="text-[#0B4F6C] font-semibold hover:underline">schedule a pigeon-net survey</Link>.
          </p>
        </div>
      }
    />
  );
}
