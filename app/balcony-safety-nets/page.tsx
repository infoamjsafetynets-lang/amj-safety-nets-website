import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Balcony Safety Nets in ${SITE.city} | ${SITE.name}`,
  description: `Balcony safety nets in ${SITE.city} measured on site. Nylon & HDPE mesh options for apartments and homes. Call ${SITE.phoneDisplay}.`,
  path: "/balcony-safety-nets",
  keywords: [
    "balcony safety nets in hyderabad",
    "apartment balcony safety net hyderabad",
    "balcony protection netting",
    "nylon balcony safety net",
    "hdpe balcony net installation",
  ],
});

const faqs = [
  {
    question: "How long does fitting a standard balcony safety net take?",
    answer:
      "Most single apartment balconies are measured, drilled into structural concrete, tensioned, and completed within two to three hours. Wrap-around verandas or multiple balconies may take half a day.",
  },
  {
    question: "Do residential associations in Hyderabad allow balcony netting?",
    answer:
      "Clear nylon and neutral white safety nets usually meet apartment association appearance guidelines because they anchor neatly inside parapet walls without altering paintwork. Checking with your facility desk ahead of time keeps entry smooth.",
  },
  {
    question: "What factors decide the final estimate for balcony netting?",
    answer:
      "Estimates depend on measured open balcony area (width times vertical drop), chosen twine thickness (monofilament nylon vs. braided HDPE), corner turns, and whether overhead soffits require extra framing.",
  },
  {
    question: "Can balcony safety nets be fitted above tempered glass railings?",
    answer:
      "Yes. Anchors are never drilled into tempered glass. Instead, fasteners sit into concrete side columns, overhead RCC ceiling slabs, and solid floor curbs beside the railing.",
  },
  {
    question: "How do you clean dust off balcony safety nets?",
    answer:
      "Outdoor dust can be rinsed off gently using water or brushed lightly with a soft broom or cloth. Avoid harsh chemical cleaners or sharp objects near the mesh strands.",
  },
  {
    question: `How do I book a balcony safety net survey in ${SITE.city}?`,
    answer: `Call ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay}, or send balcony photos on WhatsApp to arrange an on-site measurement with ${SITE.name}.`,
  },
];

export default function BalconySafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Balcony Safety Nets"
      slug="balcony-safety-nets"
      heroHeadline={`Balcony Safety Nets in ${SITE.city}`}
      heroSub={`Close open balcony railings cleanly across ${SITE.serviceRegion} while preserving sunlight, cross-breeze, and outward visibility.`}
      imagePath="/images/amj-balcony-safety-net-hyderabad-6.webp"
      imageAlt="White polymer balcony safety net stretched tautly from parapet top to slab ceiling"
      imagePosition="object-[50%_26%]"
      relatedServices={[
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Children Safety Nets", slug: "children-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Balcony Safety Nets Do &amp; Where They Suit</h2>
            <p>
              Balcony safety nets form a vertical, tensioned polymer screen spanning from your balcony handrail or floor curb up to the concrete ceiling soffit. Across apartments and independent residences in{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-kondapur" className="text-[#0B4F6C] font-semibold hover:underline">Kondapur</Link>,{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#0B4F6C] font-semibold hover:underline">Kukatpally</Link>,{" "}
              <Link href="/safety-nets-miyapur" className="text-[#0B4F6C] font-semibold hover:underline">Miyapur</Link>, and{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#0B4F6C] font-semibold hover:underline">Secunderabad</Link>, waist-high railings leave open vertical space where toddlers, pets, or wind-blown household items can face drop risks.
            </p>
            <p>
              {SITE.name} fits custom-cut netting into solid masonry and structural beams so living spaces stay bright and breezy without bulky iron bars.
            </p>
          </div>

          <div>
            <h2>Material &amp; Mesh Variants</h2>
            <h3>1. Transparent Nylon Monofilament</h3>
            <p>
              Fine single-strand copolymer mesh suited for living-room balconies where maintaining open views and low visual noticeability from indoors matters most.
            </p>
            <h3>2. UV-Treated Braided HDPE</h3>
            <p>
              Twisted high-density polyethylene engineered for sun-exposed west-facing verandas, wide terrace parapets, and stronger wind corridors.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> Our technician visits your {SITE.city} flat with physical sample coils, measures every balcony span and corner return, and locates solid RCC beams past any false ceiling.</li>
              <li><strong>Quote:</strong> You receive an itemized written estimate covering measured area and chosen material grade before any drilling begins.</li>
              <li><strong>Fit:</strong> Stainless wall hooks are placed into structural concrete or framing, and the mesh is laced tightly around all four edges with perimeter border rope.</li>
              <li><strong>Check:</strong> We inspect corner tension, anchor firmness, and cleanup together with you at handover.</li>
            </ol>
          </div>

          <div>
            <h2>What Affects Balcony Netting Costs &amp; Routine Care</h2>
            <p>
              Total job cost varies across a wide range depending on measured square footage, chosen cord thickness (light monofilament vs. heavier braided twine), L-shaped corner returns, and ceiling height. Because exact wall layout matters, quotes are confirmed only after physical measurement—never flat guesswork.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Rinse surface dust periodically with plain water or brush lightly with a soft broom. Check corner ties visually after severe storms and keep open flames or sharp scrapers away from polymer strands.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Balcony Safety Net Profiles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  src: "/images/amj-balcony-safety-net-hyderabad-2.webp",
                  label: "Outward Sightline",
                  alt: "View looking outward from inside an apartment balcony enclosed with safety netting",
                  pos: "object-[50%_26%]",
                },
                {
                  src: "/images/amj-balcony-safety-net-hyderabad-8.webp",
                  label: "Knotted Balcony Mesh",
                  alt: "White knotted balcony safety mesh fastened neatly along an apartment railing",
                  pos: "object-center",
                },
                {
                  src: "/images/amj-balcony-safety-net-hyderabad-1.webp",
                  label: "Full-Height Fitment",
                  alt: "Balcony safety net running continuously from handrail to upper slab",
                  pos: "object-[50%_24%]",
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

          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose">
            <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
              Book a Free Site Visit Across {SITE.city}
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Speak with proprietor {SITE.proprietor} on {SITE.phoneDisplay} or {SITE.secondaryPhoneDisplay} for physical sample comparisons on site.
            </p>
            <p className="text-xs font-semibold text-[#1F2933]">
              Explore{" "}
              <Link href="/areas" className="text-[#0B4F6C] hover:underline">{SITE.city} service areas</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] hover:underline">request a measurement visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
