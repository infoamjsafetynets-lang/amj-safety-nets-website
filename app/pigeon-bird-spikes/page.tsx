import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Anti-Bird Spikes in ${SITE.city} | ${SITE.name}`,
  description: `Durable stainless and polycarbonate anti-bird spikes for AC tops, ledges, and parapet walls across ${SITE.serviceRegion}. Call ${SITE.phoneDisplay}.`,
  path: "/pigeon-bird-spikes",
  keywords: [
    "anti bird spikes hyderabad",
    "pigeon spikes balcony ledge",
    "ac compressor bird deterrent",
    "bird spikes installation hyderabad",
  ],
});

const faqs = [
  {
    question: "Do anti-bird spikes injure pigeons or other birds?",
    answer:
      "No. Quality strips feature blunt, upward-angled tips that eliminate flat landing space so birds move along naturally to nearby trees without sharp cuts.",
  },
  {
    question: "Where do bird spikes work cleanly instead of full netting?",
    answer:
      "Spikes suit narrow architectural ledges, split-AC outdoor tops, signage cornices, compound coping tiles, and exposed window sills where full vertical mesh isn't practical.",
  },
  {
    question: "Should we pick stainless steel pins or all-polycarbonate strips?",
    answer:
      "UV-treated polycarbonate bases with marine stainless steel rods suit exposed sun-baked parapets, while full polycarbonate rows offer lighter flexibility along curved moldings. We bring both samples to your home visit.",
  },
  {
    question: "How are bird spike strips fastened onto tiles or painted walls?",
    answer:
      "Strips mount securely using weather-grade outdoor adhesive sealant on glazed tiles and granite, or stainless screws along concrete ledges and metal AC hoods.",
  },
  {
    question: "Can bird spikes be combined with balcony pigeon netting?",
    answer:
      "Yes. Many residents install pigeon netting across main wash balconies while fitting spike rows along narrow outer window cornices and external AC tops.",
  },
];

export default function BirdSpikesPage() {
  return (
    <ServicePageTemplate
      title="Anti-Bird Spikes"
      slug="pigeon-bird-spikes"
      heroHeadline={`Anti-Bird Spikes in ${SITE.city}`}
      heroSub={`Keep pigeons off window sills, outdoor split-AC tops, parapet ledges, and compound copings across ${SITE.serviceRegion} without enclosing views.`}
      imagePath="/images/amj-bird-spikes-hyderabad-1.webp"
      imageAlt="Anti-bird spike strip mounted cleanly along a concrete residential ledge"
      imagePosition="object-[50%_26%]"
      relatedServices={[
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
        { title: "Duct Area Safety Nets", slug: "duct-area-safety-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Ceiling Cloth Hangers", slug: "ceiling-cloth-hangers" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Anti-Bird Spikes Do &amp; Where They Suit</h2>
            <p>
              Narrow exterior ledges, window sunshades, signage tops, and outdoor split-AC housings attract pigeons looking for sheltered roosting perches above busy streets in{" "}
              <Link href="/safety-nets-madhapur" className="text-[#0B4F6C] font-semibold hover:underline">Madhapur</Link>,{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#0B4F6C] font-semibold hover:underline">Secunderabad</Link>, and{" "}
              <Link href="/safety-nets-banjara-hills" className="text-[#0B4F6C] font-semibold hover:underline">Banjara Hills</Link>. Where enclosing an outer sunshade or parapet top with netting is awkward, blunt-tipped bird spikes deny birds comfortable footing while keeping open elevations uncluttered.
            </p>
            <p>
              {SITE.name} inspects ledge width, surface finish, and sunlight exposure before fixing strips side-by-side so birds cannot roost between parallel rows.
            </p>
          </div>

          <div>
            <h2>Material &amp; Strip Variants</h2>
            <h3>Stainless Steel Pins on Polycarbonate Base</h3>
            <p>
              Thin stainless rods anchored into UV-resistant polycarbonate bases give firm multi-angle spread across wider sunshades, AC cabinets, and commercial cornices.
            </p>
            <h3>Full UV-Treated Polycarbonate Strips</h3>
            <p>
              Lightweight, non-conductive molded strips trimmed smoothly to hug tiled sills, pipe runs, and curved masonry rims without rusting in monsoon rain.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> Proprietor {SITE.proprietor} checks linear feet, ledge depth (single-row vs. twin-row coverage), and tile or plaster surfaces on site.</li>
              <li><strong>Quote:</strong> You examine physical spike samples and approve an itemized written estimate covering linear footage and fastener adhesive or anchors.</li>
              <li><strong>Fit:</strong> Ledges are wiped clean of dust and droppings, strips are bonded cleanly with weatherproof sealant or small masonry anchors, and overhang gaps are closed.</li>
              <li><strong>Check:</strong> Together we confirm zero loose ends, neat row alignment from street view, and unobstructed AC condenser airflow before finishing.</li>
            </ol>
          </div>

          <div>
            <h2>Pricing Factors &amp; Routine Upkeep</h2>
            <p>
              Total project estimates vary across a range based on total running length in linear feet, wider multi-row ledge depth, polycarbonate vs. stainless pin type, and ladder or rope reach along upper exterior sills.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Rinse wind-blown leaves off the spike base every few months using plain water so nesting twigs cannot collect between pins.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Anti-Bird Spike Profiles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  src: "/images/amj-bird-spikes-hyderabad-1.webp",
                  label: "Parapet & Ledge Strip",
                  alt: "Blunt anti-bird spikes secured neatly along a sunny balcony parapet ledge",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-bird-spikes-hyderabad-2.webp",
                  label: "Dense Stainless Prongs",
                  alt: "Close-up of polycarbonate base bird spike strip with evenly spaced stainless rods",
                  pos: "object-center",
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
              Book an Inspection for Ledges &amp; AC Tops
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Call{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.phoneDisplay}</a>{" "}
              or{" "}
              <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.secondaryPhoneDisplay}</a>, browse{" "}
              <Link href="/areas" className="text-[#0B4F6C] font-bold hover:underline">{SITE.city} areas</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">request a home survey</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
