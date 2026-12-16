import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Children Safety Nets in ${SITE.city} | ${SITE.name}`,
  description: `Children safety nets in ${SITE.city} for balconies, duplex stairs & windows. On-site measurement by ${SITE.name}. Call ${SITE.phoneDisplay}.`,
  path: "/children-safety-nets",
  keywords: [
    "children safety nets in hyderabad",
    "child safety net for balcony hyderabad",
    "duplex staircase safety net",
    "toddler balcony protection mesh",
  ],
});

const faqs = [
  {
    question: "Can children safety nets be fitted on duplex staircases as well as balconies?",
    answer:
      "Yes. Besides floor-to-ceiling balcony railings, we fit tensioned netting across open indoor staircase landings, mezzanine edges, and wide sliding windows.",
  },
  {
    question: "How are the borders secured so kids cannot pull the net loose?",
    answer:
      "We thread a heavy perimeter border cord through every edge mesh loop and fasten it onto closely spaced stainless anchor hooks drilled into structural concrete or solid framing.",
  },
  {
    question: "What factors influence the quote for child safety netting?",
    answer:
      "Quotes vary based on total open height and width, number of staircase or balcony sections, chosen mesh thickness, and wood, metal, or concrete mounting surfaces.",
  },
  {
    question: "Are soft polymer child nets gentle on hands if toddlers touch them?",
    answer:
      "Yes. Smooth nylon or braided HDPE strands have no sharp welded points or rough wire burrs, making them safe around bedrooms, play areas, and indoor stairs.",
  },
  {
    question: "Do safety nets replace adult supervision near balconies?",
    answer:
      "No. Safety netting acts as a strong secondary physical barrier against accidental slips, and toddlers should still be supervised around open balconies and windows.",
  },
];

export default function ChildrenSafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Children Safety Nets"
      slug="children-safety-nets"
      heroHeadline={`Children Safety Nets in ${SITE.city}`}
      heroSub={`Close railing bar gaps, duplex staircases, and low window sills cleanly across ${SITE.serviceRegion} without darkening family rooms.`}
      imagePath="/images/amj-children-safety-net-hyderabad-1.webp"
      imageAlt="Fine-grid child protection net anchored securely along an open apartment balcony parapet"
      imagePosition="object-[50%_22%]"
      relatedServices={[
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Window Invisible Grills", slug: "window-invisible-grills" },
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Children Safety Nets Cover Around the Home</h2>
            <p>
              Horizontal balustrade bars, glass-edge gaps, low window sills beside beds, and open duplex stairwells create everyday climbing hazards for young toddlers. Families across{" "}
              <Link href="/safety-nets-kondapur" className="text-[#0B4F6C] font-semibold hover:underline">Kondapur</Link>,{" "}
              <Link href="/safety-nets-manikonda" className="text-[#0B4F6C] font-semibold hover:underline">Manikonda</Link>,{" "}
              <Link href="/safety-nets-miyapur" className="text-[#0B4F6C] font-semibold hover:underline">Miyapur</Link>, and{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>{" "}
              use dedicated child netting to close vertical and horizontal openings gently without making interiors feel enclosed.
            </p>
          </div>

          <div>
            <h2>Mesh &amp; Placement Options</h2>
            <h3>Balcony Parapet-to-Ceiling Enclosures</h3>
            <p>
              Eliminates climbable footholds along horizontal metal rails and covers the open space above waist-high glass balustrades.
            </p>
            <h3>Duplex Stairwell &amp; Window Netting</h3>
            <p>
              Wraps indoor staircase balusters cleanly in soft nylon or braided HDPE and secures wide sliding bedroom windows.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> We inspect balcony rails, indoor stair landings, and window sills on site with sample meshes.</li>
              <li><strong>Quote:</strong> You review an itemized area-based estimate covering material gauge and mounting brackets.</li>
              <li><strong>Fit:</strong> Anchors sit in solid structural beams, timber posts, or masonry—never loose plaster—and edges are laced tightly with border rope.</li>
              <li><strong>Check:</strong> Together we test corner tightness, gap clearance, and smooth surface finish before wrap-up.</li>
            </ol>
          </div>

          <div>
            <h2>Pricing Factors &amp; Routine Maintenance</h2>
            <p>
              Final pricing varies across an itemized range based on square footage across balconies, stairs, or windows, chosen mesh aperture and cord thickness, and framing complexity around turns.
            </p>
            <p>
              <strong>Care Notes:</strong> Wipe indoor staircase nets with a damp microfiber cloth and rinse outdoor balcony nets lightly with plain water. Inspect hooks and border cords periodically, and keep patio chairs away from railings.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F2933] mb-4">
              Child Netting Reference Views
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  src: "/images/amj-children-safety-net-hyderabad-1.webp",
                  label: "Balcony Parapet Netting",
                  alt: "Tightly anchored child safety netting covering open apartment balcony rails",
                  pos: "object-[50%_22%]",
                },
                {
                  src: "/images/amj-children-safety-net-hyderabad-2.webp",
                  label: "Window Sill Protection",
                  alt: "Child barrier safety net stretched cleanly across a bright residential window",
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
                  <p className="px-3.5 py-2.5 text-xs font-bold text-[#1F2933]">{photo.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm">
            Compare{" "}
            <Link href="/areas" className="text-[#0B4F6C] font-semibold hover:underline">service areas in {SITE.city}</Link>{" "}
            or{" "}
            <Link href="/contact#quote-form" className="text-[#0B4F6C] font-semibold hover:underline">book your child-safety survey</Link>.
          </p>
        </div>
      }
    />
  );
}
