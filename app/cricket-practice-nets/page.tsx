import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Cricket Practice Nets in ${SITE.city} | ${SITE.name}`,
  description: `Heavy-impact cricket practice nets and batting enclosures custom-fitted for schools, academies, and rooftops in ${SITE.serviceRegion}. Call ${SITE.phoneDisplay}.`,
  path: "/cricket-practice-nets",
  keywords: [
    "cricket practice nets hyderabad",
    "cricket batting cage installation",
    "terrace cricket pitch netting",
    "academy cricket nets hyderabad",
  ],
});

const faqs = [
  {
    question: "Can cricket practice cages handle leather balls as well as tennis balls?",
    answer:
      "Yes—specify ball type during your survey so we supply thicker high-tenacity braided cord behind the batter and along upper side walls for hard-ball impact.",
  },
  {
    question: "Can rooftop apartment terraces or narrow side yards fit a batting lane?",
    answer:
      "Narrow side driveways, gated community rooftops, and backyard turf strips often accommodate single practice lanes enclosed safely on all sides and overhead.",
  },
  {
    question: "Are cricket practice nets removable or adjustable around open grounds?",
    answer:
      "Top guide-wire runs with sliding curtain rings allow coaches or residents to draw side bays open cleanly when multipurpose turf use is needed.",
  },
  {
    question: "Does intense afternoon sunlight weaken rooftop cricket cages?",
    answer:
      "UV-stabilized HDPE polymer cords slow sun brittleness cleanly across open terraces and coaching grounds.",
  },
  {
    question: "How do I get a square-foot estimate for an academy or terrace net?",
    answer: `Reach ${SITE.name} on ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay} to book an on-site measurement covering lane length, width, and frame height.`,
  },
];

export default function CricketPracticeNetsPage() {
  return (
    <ServicePageTemplate
      title="Cricket Practice Nets"
      slug="cricket-practice-nets"
      heroHeadline={`Cricket Practice Nets in ${SITE.city}`}
      heroSub={`Set up impact-resistant batting lanes and box-cricket enclosures for terraces, schools, and academies across ${SITE.serviceRegion}.`}
      imagePath="/images/amj-cricket-practice-net-hyderabad-1.webp"
      imageAlt="Heavy knotted cricket practice cage enclosure suspended across steel guide wires"
      relatedServices={[
        { title: "Sports Nets", slug: "sports-nets" },
        { title: "Monkey Safety Nets", slug: "monkey-safety-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Cricket Practice Nets Cover &amp; Where They Suit</h2>
            <p>
              Whether setting up a coaching lane at a school playground, building an apartment terrace pitch, or enclosing a residential side lane in{" "}
              <Link href="/safety-nets-kompally" className="text-[#0B4F6C] font-semibold hover:underline">Kompally</Link>,{" "}
              <Link href="/safety-nets-uppal" className="text-[#0B4F6C] font-semibold hover:underline">Uppal</Link>,{" "}
              <Link href="/safety-nets-miyapur" className="text-[#0B4F6C] font-semibold hover:underline">Miyapur</Link>, or{" "}
              <Link href="/safety-nets-manikonda" className="text-[#0B4F6C] font-semibold hover:underline">Manikonda</Link>, contained batting cages keep fast shots safely inside the play corridor and protect surrounding windows and streetlights.
            </p>
            <p>
              {SITE.name} configures custom-rigged cages sized around your exact pitch width, run-up distance, and overhead roof clearance.
            </p>
          </div>

          <div>
            <h2>Twine &amp; Rigging Styles</h2>
            <h3>Impact-Rated Braided HDPE Cricket Cages</h3>
            <p>
              Thick knotted twine engineered to absorb repetitive fast drives without stretching out of alignment or snagging leather stitching.
            </p>
            <h3>Slide-Back Arena &amp; Multi-Lane Dividers</h3>
            <p>
              Overhead steel tension cables let academies divide double lanes quickly or slide interior partitions neatly aside for open fielding drills.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> Proprietor {SITE.proprietor} checks pitch length, side clearance from compound walls, post anchor positions, and overhead lighting heights.</li>
              <li><strong>Quote:</strong> You compare leather-ball and tennis-ball twine thicknesses in person and approve an itemized lane-by-lane estimate.</li>
              <li><strong>Fit:</strong> Galvanized support wires tension evenly between corner posts, and reinforced net panels hang with slack bottom skirting to trap low drives.</li>
              <li><strong>Check:</strong> We test net drape behind the crease, ground-level edge weighting, and entrance lap ties together before handover.</li>
            </ol>
          </div>

          <div>
            <h2>Pricing Factors &amp; Routine Maintenance</h2>
            <p>
              Total project range depends on enclosed surface area across two walls, backstop, and ceiling canopy, heavier leather-ball cord gauge vs. recreational tennis-ball mesh, and support post hardware.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Keep bowling machine stands and sharp wickets slightly inside boundary panels so metal edges never scuff cords during fast drills.
            </p>
          </div>

          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose">
            <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
              Book a Pitch or Terrace Measurement
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Call{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.phoneDisplay}</a>{" "}
              or{" "}
              <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.secondaryPhoneDisplay}</a>, browse{" "}
              <Link href="/areas" className="text-[#0B4F6C] font-bold hover:underline">{SITE.city} service areas</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">request an inspection</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
