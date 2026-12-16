import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Ceiling Cloth Hangers in ${SITE.city} | ${SITE.name}`,
  description: `Pulley-operated balcony ceiling cloth hangers measured and fitted neatly for ${SITE.serviceRegion} flats. Zero floor clutter. Call ${SITE.phoneDisplay}.`,
  path: "/ceiling-cloth-hangers",
  keywords: [
    "ceiling cloth hangers hyderabad",
    "pulley cloth drying rack balcony",
    "overhead clothes hanger installation",
    "apartment ceiling cloth stand hyderabad",
  ],
});

const faqs = [
  {
    question: "How does a pulley ceiling cloth hanger work on an apartment balcony?",
    answer:
      "Each stainless drying rod connects via nylon pulley cords to wall-mounted cleats. Lower one rod at a time to hang laundry comfortably at shoulder height, then raise it smoothly toward the ceiling.",
  },
  {
    question: "How much walking space stays free after ceiling hanger fitting?",
    answer:
      "Because all six rods retract near the ceiling soffit when lifted, chairs, flower pots, and floor walkways across narrow wash balconies remain completely open.",
  },
  {
    question: "Can ceiling cloth hangers be installed on false-ceiling balconies?",
    answer:
      "During site measurement, our technician checks whether solid concrete slab lies closely above gypsum or PVC panels and extends anchor bolts into load-bearing RCC concrete rather than thin decorative boards.",
  },
  {
    question: "What happens if safety netting or invisible grills are already installed?",
    answer:
      "Overhead pulley rods run safely inward of balcony safety nets and SS316 invisible grills so wet clothes never brush against perimeter mesh.",
  },
  {
    question: "What rod lengths are available for compact or wide wash areas?",
    answer:
      "Standard multi-rod brackets scale from compact four-foot wash recesses up to longer living-room balcony spans depending on wall cleat clearance and ceiling piping.",
  },
];

export default function CeilingClothHangersPage() {
  return (
    <ServicePageTemplate
      title="Ceiling Cloth Hangers"
      slug="ceiling-cloth-hangers"
      heroHeadline={`Ceiling Cloth Hangers in ${SITE.city}`}
      heroSub={`Reclaim narrow apartment balcony floors across ${SITE.serviceRegion} with smooth, individually lowered overhead drying rods.`}
      imagePath="/images/amj-cloth-hanger-hyderabad-2.webp"
      imageAlt="Overhead ceiling cloth drying hanger with independent stainless rods above an apartment balcony"
      relatedServices={[
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Anti-Bird Spikes", slug: "pigeon-bird-spikes" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Ceiling Cloth Hangers Do &amp; Where They Suit</h2>
            <p>
              Floor-standing drying racks quickly crowd utility wash areas and narrow apartment verandas across{" "}
              <Link href="/safety-nets-kondapur" className="text-[#0B4F6C] font-semibold hover:underline">Kondapur</Link>,{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#0B4F6C] font-semibold hover:underline">Kukatpally</Link>,{" "}
              <Link href="/safety-nets-miyapur" className="text-[#0B4F6C] font-semibold hover:underline">Miyapur</Link>, and{" "}
              <Link href="/safety-nets-manikonda" className="text-[#0B4F6C] font-semibold hover:underline">Manikonda</Link>. Overhead ceiling cloth hangers lift wet garments cleanly beneath ceiling air flow while freeing the floor below for washing machines, planters, or seating.
            </p>
            <p>
              Each rod raises and lowers independently using smooth pulley wheels so heavy towels, bedsheets, and everyday shirts dry neatly above balustrade height out of exterior street view.
            </p>
          </div>

          <div>
            <h2>Hardware &amp; Rod Configuration Options</h2>
            <h3>Stainless Steel Pipes &amp; Corrosion-Resistant Brackets</h3>
            <p>
              Rust-resistant stainless steel pipes pair with smooth-gliding ceiling pulleys and heavy nylon cord matched neatly to side-wall tie cleats.
            </p>
            <h3>Four-Rod vs. Six-Rod Balcony Sets</h3>
            <p>
              Narrow utility decks work comfortably with compact four-rod arrays, while longer balconies accept six parallel rods spaced evenly around ceiling lights and fan blades.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> We verify ceiling concrete access, balcony light positions, wall cleat reach, and clear rod length during a quick apartment check.</li>
              <li><strong>Quote:</strong> You inspect sample pipe gauge, pulley brackets, and cord hardware alongside a written quote matched to rod count and length.</li>
              <li><strong>Fit:</strong> Ceiling pulleys bolt firmly into structural RCC concrete, rods are threaded cleanly onto braided cord runs, and wall cleats sit level beside the balcony door.</li>
              <li><strong>Check:</strong> Together we raise and lower every rod loaded gently by hand to confirm smooth pulley alignment and crisp stop-lock tying.</li>
            </ol>
          </div>

          <div>
            <h2>Pricing Factors &amp; Routine Upkeep</h2>
            <p>
              Quotation ranges depend on total pipe length, number of rods (typically four to six), ceiling drop rods required past false ceilings, and stainless hardware thickness.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Wipe damp steel rods with a dry cloth periodically, distribute heavy denim or blankets across two rods rather than overloading one line, and check pulley cord knots seasonally.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Ceiling Hanger Gallery Views
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  src: "/images/amj-cloth-hanger-hyderabad-1.webp",
                  label: "Elevated Drying Rods",
                  alt: "Retracted overhead cloth drying rods mounted cleanly beneath balcony ceiling",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-cloth-hanger-hyderabad-3.webp",
                  label: "Protected Utility Setup",
                  alt: "Ceiling cloth hanger paired inside a pigeon-netted utility balcony",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-cloth-hanger-hyderabad-4.webp",
                  label: "Side Cleat Alignment",
                  alt: "Braided pulley cords anchored neatly beside a balcony wall cleat",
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
                  <p className="px-4 py-2.5 text-xs font-bold text-[#1F2933] border-t border-gray-100">
                    {photo.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose">
            <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
              Schedule a Balcony Ceiling Measurement
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Dial{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.phoneDisplay}</a>{" "}
              or{" "}
              <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.secondaryPhoneDisplay}</a>, explore{" "}
              <Link href="/areas" className="text-[#0B4F6C] font-bold hover:underline">{SITE.city} coverage</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">book an inspection visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
