import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Duct Area Safety Nets in ${SITE.city} | ${SITE.name}`,
  description: `Enclose open ventilation shafts, OTS lightwells, and plumbing ducts across ${SITE.serviceRegion} apartments cleanly. Call ${SITE.phoneDisplay}.`,
  path: "/duct-area-safety-nets",
  keywords: [
    "duct area safety nets hyderabad",
    "ventilation shaft bird netting",
    "ots lightwell safety net",
    "plumbing duct pigeon net hyderabad",
  ],
});

const faqs = [
  {
    question: "Why enclose an apartment duct shaft or OTS ventilation well?",
    answer:
      "Unprotected building shafts invite pigeons to nest directly above bathroom vents, kitchen exhaust fans, and rainwater downpipes while accumulating dropped waste across lower floors.",
  },
  {
    question: "Does duct netting block bathroom or kitchen ventilation airflow?",
    answer:
      "No. Open square or diamond mesh geometry lets rising humid air and exhaust drafts escape freely while keeping roosting birds out of the shaft.",
  },
  {
    question: "Can installers cover vertical duct spans across single or multiple floors?",
    answer:
      "Yes. Technicians can enclose individual apartment shaft windows from inside your utility bay or rig continuous top-to-bottom shaft netting with building society permission.",
  },
  {
    question: "What net material handles tight shaft sunlight and moisture cleanly?",
    answer:
      "Braided UV-stabilized HDPE netting handles damp exhaust humidity, plumbing condensation, and high overhead sunlight without rotting.",
  },
  {
    question: "How can plumbers access vertical risers behind a netted duct?",
    answer:
      "Mention maintenance access during measurement so border ropes along an inspection frame can be unlaced neatly for pipe repairs and re-tied afterward.",
  },
];

export default function DuctAreaSafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Duct Area Safety Nets"
      slug="duct-area-safety-nets"
      heroHeadline={`Duct Area Safety Nets in ${SITE.city}`}
      heroSub={`Shield recessed plumbing chases, OTS lightwells, and multi-floor ventilation ducts across ${SITE.serviceRegion} against pigeon nesting and dropped litter.`}
      imagePath="/images/amj-duct-safety-net-hyderabad-1.webp"
      imageAlt="Multi-floor residential ventilation duct shaft enclosed cleanly with polymer safety netting"
      imagePosition="object-[50%_26%]"
      relatedServices={[
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Anti-Bird Spikes", slug: "pigeon-bird-spikes" },
        { title: "Ceiling Cloth Hangers", slug: "ceiling-cloth-hangers" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Duct Area Safety Nets Cover &amp; Where They Suit</h2>
            <p>
              Modern residential towers and multi-storey apartment blocks in{" "}
              <Link href="/safety-nets-madhapur" className="text-[#0B4F6C] font-semibold hover:underline">Madhapur</Link>,{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-kondapur" className="text-[#0B4F6C] font-semibold hover:underline">Kondapur</Link>, and{" "}
              <Link href="/safety-nets-uppal" className="text-[#0B4F6C] font-semibold hover:underline">Uppal</Link> rely on recessed vertical ducts to run plumbing lines, AC drain risers, and kitchen exhaust outlets. Left uncovered at roof level or flat recesses, those narrow wells quickly become pigeon roosts whose feathers and droppings drift into lower bathrooms.
            </p>
            <p>
              {SITE.name} encloses roof shaft mouths, utility louvers, and vertical side cutouts with taut polymer netting so shafts remain breathable yet bird-free.
            </p>
          </div>

          <div>
            <h2>Shaft &amp; Material Options</h2>
            <h3>Overhead Roof-Top Shaft Sealing</h3>
            <p>
              Blocks pigeons from entering the top mouth of shared apartment ventilation wells using heavy weather-resistant HDPE cords anchored around terrace parapet curbs.
            </p>
            <h3>Single-Flat Duct Window &amp; AC Niche Enclosures</h3>
            <p>
              Custom perimeter lacing fitted cleanly across individual apartment utility openings and split-AC pipe niches without obstructing exhaust fans.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> Our technician inspects shaft width, riser pipe offsets, and safe anchor access from terrace roofs or apartment frames.</li>
              <li><strong>Quote:</strong> You review cord gauge samples and receive an itemized square-foot quote accounting for access and pipe cutouts.</li>
              <li><strong>Fit:</strong> Stainless wall hooks are drilled securely into solid concrete beams and edges laced continuously around plumbing risers.</li>
              <li><strong>Check:</strong> We inspect every corner tie and pipe sleeve with you so zero bird entry slots remain open.</li>
            </ol>
          </div>

          <div>
            <h2>Cost Factors &amp; Maintenance Care</h2>
            <p>
              Project estimates span a range depending on covered shaft square footage, rooftop vs. side-wall access height, heavy UV-HDPE twine grade, and plumbing pipe collar tailoring.
            </p>
            <p>
              <strong>Care Notes:</strong> Check roof shaft borders twice a year after monsoon storms and ensure plumbing teams re-lace temporary inspection openings tightly after maintenance.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Duct &amp; Shaft Protection Views
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  src: "/images/amj-duct-safety-net-hyderabad-1.webp",
                  label: "Vertical Shaft Barrier",
                  alt: "Vertical apartment duct shaft shielded cleanly with continuous bird netting",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-building-safety-net-hyderabad-1.webp",
                  label: "Exterior Recess Coverage",
                  alt: "Multi-storey outer building recess enclosed neatly with taut safety mesh",
                  pos: "object-[50%_26%]",
                },
              ].map((photo) => (
                <div key={photo.src} className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs">
                  <div className="relative aspect-[4/3] w-full bg-[#E8F3F6]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 380px"
                      className={`object-cover ${photo.pos}`}
                      loading="lazy"
                    />
                  </div>
                  <p className="px-4 py-2.5 text-xs font-bold text-[#1F2933] border-t border-gray-100">
                    {photo.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose">
            <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
              Arrange a Shaft or Utility Duct Inspection
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Call{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.phoneDisplay}</a>{" "}
              or{" "}
              <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.secondaryPhoneDisplay}</a>, explore{" "}
              <Link href="/areas" className="text-[#0B4F6C] font-bold hover:underline">{SITE.city} areas</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">schedule a site check</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
