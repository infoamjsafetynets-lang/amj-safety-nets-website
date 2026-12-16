import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Sports Nets in ${SITE.city} | ${SITE.name}`,
  description: `Custom boundary sports nets for apartment play courts, rooftop turf arenas, and school grounds across ${SITE.serviceRegion}. Call ${SITE.phoneDisplay}.`,
  path: "/sports-nets",
  keywords: [
    "sports nets hyderabad",
    "turf boundary netting",
    "rooftop play area net",
    "football badminton barrier net hyderabad",
  ],
});

const faqs = [
  {
    question: "Which sports setups can AMJ Safety Net enclose around Hyderabad?",
    answer:
      "Community rooftop turf areas, apartment box-cricket courts, badminton alleys, volleyball perimeters, and school playground boundaries.",
  },
  {
    question: "What mesh apertures prevent shuttlecocks, tennis balls, and footballs from escaping?",
    answer:
      "Different ball sizes require matched diamond or square grids—tighter mesh for shuttlecocks and cricket balls, and wider high-impact boundary cord for footballs or multipurpose play.",
  },
  {
    question: "Can boundary nets handle sunny rooftops and monsoon downpours?",
    answer:
      "Yes. UV-treated braided HDPE and weather-stabilized nylon cords withstand intense afternoon sun and monsoon showers without stiffening prematurely.",
  },
  {
    question: "How are high perimeter sports nets supported around open courts?",
    answer:
      "Perimeter ropes run along existing chain-link posts, rooftop boundary columns, or custom vertical steel poles tensioned with galvanized guide cables.",
  },
  {
    question: "How is a sports ground or community terrace quoted?",
    answer: `Call ${SITE.phoneDisplay} to arrange an on-site dimension survey; written quotes reflect exact perimeter length, height, overhead canopy area, and chosen twine thickness.`,
  },
];

export default function SportsNetsPage() {
  return (
    <ServicePageTemplate
      title="Sports Nets"
      slug="sports-nets"
      heroHeadline={`Sports Nets in ${SITE.city}`}
      heroSub={`Contain fast-moving balls and shuttlecocks cleanly across apartment play zones, rooftop turfs, and school grounds in ${SITE.serviceRegion}.`}
      imagePath="/images/amj-sports-net-hyderabad-1.webp"
      imageAlt="High perimeter braided boundary sports net rigged around an outdoor play court"
      relatedServices={[
        { title: "Cricket Practice Nets", slug: "cricket-practice-nets" },
        { title: "Monkey Safety Nets", slug: "monkey-safety-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Sports Boundary Nets Do &amp; Where They Suit</h2>
            <p>
              Gated apartment clubhouses, school campuses, and commercial turf courts across{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-kokapet" className="text-[#0B4F6C] font-semibold hover:underline">Kokapet</Link>,{" "}
              <Link href="/safety-nets-kondapur" className="text-[#0B4F6C] font-semibold hover:underline">Kondapur</Link>, and{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#0B4F6C] font-semibold hover:underline">Kukatpally</Link> keep outdoor play active on compact rooftops and multi-use grounds. High perimeter netting prevents stray footballs, basketballs, or shuttlecocks from flying over parapet walls onto parked cars or nearby windows.
            </p>
            <p>
              {SITE.name} measures court perimeters, overhead lighting trusses, and corner post spacing so tensioned sports nets cushion fast impacts smoothly.
            </p>
          </div>

          <div>
            <h2>Sport-Matched Netting Variants</h2>
            <h3>Box-Cricket &amp; Multipurpose Turf Enclosures</h3>
            <p>
              Abrasion-resistant braided polymer mesh spanning side fences and full overhead net canopies to turn compact terraces into contained evening play zones.
            </p>
            <h3>Badminton, Volleyball &amp; Terrace Partition Nets</h3>
            <p>
              Lighter knotted cords with smaller apertures that stop shuttlecocks and separate simultaneous court lanes neatly.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> Our team measures court perimeter run, side fence height, floodlight clearance, and overhead span sag allowance on site.</li>
              <li><strong>Quote:</strong> Facility committees or arena owners review physical twine gauges and receive a clear area-based written quote.</li>
              <li><strong>Fit:</strong> Heavy guide cables stretch cleanly across perimeter columns and corner struts, holding boundary panels taut without obstructing play lines.</li>
              <li><strong>Check:</strong> Bottom skirting seals, corner tension turnbuckles, and entry gate overlap are checked jointly with management before handover.</li>
            </ol>
          </div>

          <div>
            <h2>Cost Factors &amp; Routine Upkeep</h2>
            <p>
              Project pricing spans a range based on perimeter wall height, overhead ceiling coverage, knotted twine thickness, and structural support cables or pole framing required.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Keep sharp metal turf rakes away from lower cord seams, inspect bottom skirting after heavy tournament weekends, and re-tension guide wires seasonally.
            </p>
          </div>

          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose">
            <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
              Book a Court or Rooftop Ground Survey
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Call{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.phoneDisplay}</a>{" "}
              or{" "}
              <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.secondaryPhoneDisplay}</a>, see{" "}
              <Link href="/areas" className="text-[#0B4F6C] font-bold hover:underline">{SITE.city} areas</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">request a ground visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
