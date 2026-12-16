import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { getPublishableProjects } from "@/lib/data/projects";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";
import GalleryGrid, { type GalleryPhotoItem } from "@/components/GalleryGrid";

export const metadata = buildMetadata({
  title: `Visual Reference Gallery | ${SITE.name}`,
  description: `Browse sample layouts of netting enclosures and SS316 wire grills across balconies, windows, and shafts in ${SITE.city}.`,
  path: "/gallery",
  keywords: [
    "amj safety net gallery",
    "balcony mesh styles",
    "ss316 grill examples",
  ],
});

const GALLERY_ITEMS: GalleryPhotoItem[] = [
  { id: 1, title: "Floor-to-Soffit Balcony Net", cat: "Balcony Nets", path: "/images/amj-balcony-safety-net-hyderabad-6.webp", pos: "object-[50%_26%]", alt: "Polymer mesh spanning cleanly between handrail and ceiling slab" },
  { id: 2, title: "Vertical Marine Wire Array", cat: "Balcony Grills", path: "/images/amj-balcony-invisible-grill-hyderabad-3.webp", alt: "Tight vertical SS316 cables mounted along an elevated veranda" },
  { id: 3, title: "Sliding Shutter Wire Guard", cat: "Window Grills", path: "/images/amj-window-invisible-grill-hyderabad-1.webp", pos: "object-[50%_26%]", alt: "Coated stainless strands aligned beside open sliding glass panels" },
  { id: 4, title: "Knotted White Rail Mesh", cat: "Balcony Nets", path: "/images/amj-balcony-safety-net-hyderabad-8.webp", alt: "Daylight view of knotted copolymer net fastened to balcony parapet" },
  { id: 5, title: "Toddler Parapet Mesh", cat: "Child & Pet Nets", path: "/images/amj-children-safety-net-hyderabad-1.webp", pos: "object-[50%_22%]", alt: "Fine-grid mesh closing horizontal metal bar gaps on a balcony" },
  { id: 6, title: "Full-Span Pet Enclosure", cat: "Child & Pet Nets", path: "/images/amj-pet-safety-net-hyderabad-1.webp", alt: "Heavy braided polymer mesh enclosing tall balcony height for pets" },
  { id: 7, title: "Utility & AC Bird Screen", cat: "Pigeon & Duct Nets", path: "/images/amj-pigeon-safety-net-hyderabad-1.webp", alt: "Fine bird-blocking screen covering wash ledge and condenser recess" },
  { id: 8, title: "Multi-Storey Duct Net", cat: "Pigeon & Duct Nets", path: "/images/amj-duct-safety-net-hyderabad-1.webp", pos: "object-[50%_28%]", alt: "Vertical service shaft shielded with continuous bird netting" },
  { id: 9, title: "Exterior Window Bird Screen", cat: "Pigeon & Duct Nets", path: "/images/amj-building-safety-net-hyderabad-1.webp", pos: "object-[50%_26%]", alt: "Outer elevation shielded cleanly against roosting pigeons" },
  { id: 10, title: "Indoor Sightline View", cat: "Balcony Nets", path: "/images/amj-balcony-safety-net-hyderabad-2.webp", pos: "object-[50%_26%]", alt: "Outward view looking straight through tensioned clear netting" },
  { id: 11, title: "Translucent Parapet Screen", cat: "Balcony Nets", path: "/images/amj-balcony-safety-net-hyderabad-1.webp", pos: "object-[50%_24%]", alt: "Translucent netting fixed from masonry parapet up to slab soffit" },
  { id: 12, title: "Upper-Floor Balcony Mesh", cat: "Balcony Nets", path: "/images/amj-balcony-safety-net-hyderabad-3.webp", pos: "object-[50%_26%]", alt: "High-floor balcony neatly wrapped with copolymer netting" },
  { id: 13, title: "Facade-Matched Balcony Net", cat: "Balcony Nets", path: "/images/amj-balcony-safety-net-hyderabad-7.webp", pos: "object-[50%_28%]", alt: "UV-treated netting aligned smoothly with exterior concrete walls" },
  { id: 14, title: "Wide Multi-Bay Enclosure", cat: "Balcony Nets", path: "/images/amj-balcony-safety-net-hyderabad-4.webp", pos: "object-[50%_28%]", alt: "Long multi-bay balcony parapet covered with taut perimeter mesh" },
  { id: 15, title: "Terrace Opening Netting", cat: "Balcony Nets", path: "/images/amj-balcony-safety-net-hyderabad-5.webp", alt: "Open terrace sit-out protected vertically with outdoor netting" },
  { id: 16, title: "Window Sill Child Screen", cat: "Child & Pet Nets", path: "/images/amj-children-safety-net-hyderabad-2.webp", pos: "object-[50%_26%]", alt: "Tensioned protective mesh anchored around a bright home window" },
  { id: 17, title: "Wash Balcony Bird Net", cat: "Pigeon & Duct Nets", path: "/images/amj-pigeon-safety-net-hyderabad-2.webp", pos: "object-[50%_26%]", alt: "Fine-weave bird net sealing off a residential laundry veranda" },
  { id: 18, title: "Zero-Gap Exterior Span", cat: "Pigeon & Duct Nets", path: "/images/amj-pigeon-safety-net-hyderabad-3.webp", pos: "object-[50%_26%]", alt: "Perimeter-laced anti-bird screen stretched tightly across wall reveal" },
  { id: 19, title: "Balcony SS316 Strand Setup", cat: "Balcony Grills", path: "/images/amj-balcony-invisible-grill-hyderabad-1.webp", pos: "object-[50%_26%]", alt: "Evenly spaced stainless cables enclosing an open balcony rail" },
  { id: 20, title: "Anodized Channel Profile", cat: "Balcony Grills", path: "/images/amj-balcony-invisible-grill-hyderabad-2.webp", alt: "Slim aluminum track retaining tensioned vertical steel wires" },
  { id: 21, title: "Track & Fastener Detail", cat: "Balcony Grills", path: "/images/amj-invisible-grill-track-hyderabad-1.webp", alt: "Close look at anchor bolt placement along invisible grill rail" },
  { id: 22, title: "Tall Casement Window Wires", cat: "Window Grills", path: "/images/amj-window-invisible-grill-hyderabad-2.webp", alt: "Stainless window safety cables fitted across a tall bedroom opening" },
  { id: 23, title: "Panoramic Glass Wire Array", cat: "Window Grills", path: "/images/amj-window-invisible-grill-hyderabad-3.webp", pos: "object-[50%_26%]", alt: "Full-height glass window bay guarded by slender SS316 strands" },
  { id: 24, title: "Border Cord Tensioning", cat: "Site Crew", path: "/images/amj-installation-team-hyderabad-1.webp", pos: "object-[50%_20%]", alt: "Installer tightening perimeter tension cord on a residential veranda" },
  { id: 25, title: "Anchor Spacing Check", cat: "Site Crew", path: "/images/amj-installation-team-hyderabad-2.webp", pos: "object-[50%_22%]", alt: "Technician reviewing stainless hook alignment prior to lacing net" },
  { id: 26, title: "Parapet Bird Spike Strip", cat: "Bird Spikes", path: "/images/amj-bird-spikes-hyderabad-1.webp", pos: "object-[50%_26%]", alt: "Blunt polycarbonate bird spike row secured on an exterior ledge" },
  { id: 27, title: "Multi-Prong Ledge Deterrent", cat: "Bird Spikes", path: "/images/amj-bird-spikes-hyderabad-2.webp", alt: "Close look at multi-angle stainless spikes guarding flat ledges" },
  { id: 28, title: "Six-Rod Pulley Hanger", cat: "Cloth Hangers", path: "/images/amj-cloth-hanger-hyderabad-2.webp", alt: "Overhead stainless cloth drying rods fitted along a bright balcony soffit" },
  { id: 29, title: "Balcony Ceiling Drying Line", cat: "Cloth Hangers", path: "/images/amj-cloth-hanger-hyderabad-3.webp", pos: "object-[50%_26%]", alt: "Overhead cloth hanger installed neatly inside a pigeon-netted utility balcony" },
  { id: 30, title: "Rooftop Boundary Sports Net", cat: "Sports & Monkey", path: "/images/amj-sports-net-hyderabad-1.webp", alt: "High perimeter sports netting enclosing an outdoor multi-sport court" },
  { id: 31, title: "Practice Cage Cricket Net", cat: "Sports & Monkey", path: "/images/amj-cricket-practice-net-hyderabad-1.webp", alt: "Braided cricket batting cage net suspended on tension guide cables" },
  { id: 32, title: "Heavy Terrace Monkey Mesh", cat: "Sports & Monkey", path: "/images/amj-monkey-safety-net-hyderabad-1.webp", pos: "object-[50%_24%]", alt: "Thick high-tenacity HDPE netting enclosing a residential balcony against monkeys" },
];

export default function GalleryPage() {
  const publishedProjects = getPublishableProjects();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Photos", url: `${SITE.url}/gallery` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Visual Reference", href: "/gallery" }]} />

      <section className="py-16 md:py-20 bg-[#0B4F6C] text-white text-center border-b border-[#07384D]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Reference Portfolio
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Netting &amp; Cable Fitment Examples
          </h1>
          <p className="text-lg text-[#E8F3F6] max-w-2xl mx-auto leading-relaxed">
            Explore sample setups showing how polymer safety nets and coated SS316 wires sit across balconies, windows, and utility shafts in {SITE.city}.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <GalleryGrid items={GALLERY_ITEMS} />

          <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-2xl border">
            <div>
              <h2 className="font-heading text-xl font-extrabold text-[#1F2933]">
                Completed Field Projects ({publishedProjects.length})
              </h2>
              <p className="text-sm text-[#4B5563]">
                Customer-approved project entries and material logs appear on our dedicated archive page.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#0B4F6C] text-white font-bold text-sm hover:bg-[#07384D] transition-colors shrink-0"
            >
              Visit Projects Archive →
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Examine Material Samples in Your Own Daylight"
        subtitle={`Book a measurement visit anywhere in ${SITE.city} to compare mesh grades and wire finishes firsthand.`}
      />
    </>
  );
}
