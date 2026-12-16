import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Monkey Safety Nets in ${SITE.city} | ${SITE.name}`,
  description: `Heavy braided UV-treated monkey safety nets for balconies, villa terraces, and green-belt homes across ${SITE.serviceRegion}. Call ${SITE.phoneDisplay}.`,
  path: "/monkey-safety-nets",
  keywords: [
    "monkey safety nets hyderabad",
    "heavy balcony monkey netting",
    "terrace monkey barrier net",
    "green belt apartment safety nets",
  ],
});

const faqs = [
  {
    question: "How does a monkey safety net differ from ordinary balcony or bird netting?",
    answer:
      "Monkey deterrence uses noticeably thicker twisted high-density cord, heavier perimeter border rope, and closer stainless hook spacing so strong tugging or climbing animals cannot part individual knots.",
  },
  {
    question: "Where around Hyderabad are monkey safety nets commonly installed?",
    answer:
      "Gated villas, top-floor terrace gardens, hillside residential pockets, and apartments near wooded parks often enclose verandas, kitchen windows, and overhead terraces with heavier twine.",
  },
  {
    question: "Can heavy monkey netting enclose an open terrace without a ceiling slab?",
    answer:
      "Where no overhead concrete roof exists, galvanized steel support poles or sturdy framing cables create an overhead canopy boundary before border lacing begins.",
  },
  {
    question: "Does thicker HDPE netting darken indoor living rooms?",
    answer:
      "Open square spacing lets natural sunlight and evening air move cleanly indoors while establishing a solid physical barrier along outer railings.",
  },
  {
    question: "How can I inspect thick monkey-grade cord before placing an order?",
    answer: `Call ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay} to schedule a free site survey; our technician brings thick sample coils straight to your terrace or balcony.`,
  },
];

export default function MonkeySafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Monkey Safety Nets"
      slug="monkey-safety-nets"
      heroHeadline={`Monkey Safety Nets in ${SITE.city}`}
      heroSub={`Protect terrace gardens, villa verandas, and balconies near wooded corridors across ${SITE.serviceRegion} with heavy reinforced HDPE netting.`}
      imagePath="/images/amj-monkey-safety-net-hyderabad-1.webp"
      imageAlt="Heavy braided polymer monkey safety net anchored tautly around a residential balcony"
      imagePosition="object-[50%_24%]"
      relatedServices={[
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
        { title: "Sports Nets", slug: "sports-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>What Monkey Safety Nets Do &amp; Where They Suit</h2>
            <p>
              Residential enclaves bordering parks, rock outcrops, and tree-lined green corridors across{" "}
              <Link href="/safety-nets-jubilee-hills" className="text-[#0B4F6C] font-semibold hover:underline">Jubilee Hills</Link>,{" "}
              <Link href="/safety-nets-kompally" className="text-[#0B4F6C] font-semibold hover:underline">Kompally</Link>,{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#0B4F6C] font-semibold hover:underline">Secunderabad</Link>, and{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#0B4F6C] font-semibold hover:underline">Gachibowli</Link> sometimes experience monkeys entering open terraces, kitchen windows, and drying verandas. Light clear nylon suitable for pigeons stretches too easily when leaned on by heavier animals.
            </p>
            <p>
              {SITE.name} fits heavy twisted UV-treated HDPE mesh anchored with reinforced perimeter cables and tightly spaced wall hooks so balconies and rooftop gardens stay protected without blocking sunlight.
            </p>
          </div>

          <div>
            <h2>Cord Thickness &amp; Structural Options</h2>
            <h3>Heavy Braided HDPE Barrier Mesh</h3>
            <p>
              High-tenacity knotted polyethylene twine resists tearing, sun brittleness, and vigorous pulling along exposed railings and open garden setbacks.
            </p>
            <h3>Full-Canopy Terrace &amp; Overhead Framing</h3>
            <p>
              For open roof decks without concrete ceilings, galvanized support posts and cross-tension wires hold overhead mesh cleanly across wide sit-out areas.
            </p>
          </div>

          <div>
            <h2>Installation Process: Measure → Quote → Fit → Check</h2>
            <ol>
              <li><strong>Measure:</strong> Proprietor {SITE.proprietor} inspects perimeter wall heights, open roof edges, fruit trees nearby, and masonry beam solidity on site.</li>
              <li><strong>Quote:</strong> You test physical sample twine gauges by hand and review an itemized estimate covering heavy net sq.ft and any support poles.</li>
              <li><strong>Fit:</strong> Heavy stainless hooks are embedded closely into structural concrete and perimeter border ropes are locked tightly without slack floor pockets.</li>
              <li><strong>Check:</strong> We pull-test border seams, gate tie sections, and overhead canopy tension together with you at handover.</li>
            </ol>
          </div>

          <div>
            <h2>Factors Affecting Cost &amp; Ongoing Care</h2>
            <p>
              Estimate ranges reflect total vertical plus overhead canopy square footage, thicker heavy-duty twine grade, closer masonry hook spacing, and galvanized pole framing when enclosing open terraces.
            </p>
            <p>
              <strong>Maintenance Notes:</strong> Keep outdoor fruit bowls or open kitchen waste bins out of outer terrace reach, rinse dust cleanly with plain water, and verify border knots after stormy seasons.
            </p>
          </div>

          <div className="bg-[#E8F3F6] rounded-2xl p-6 border border-[#0B4F6C]/20 not-prose">
            <h3 className="font-heading text-lg font-extrabold text-[#1F2933] mb-2">
              Compare Heavy Twine Samples at Home
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Call{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.phoneDisplay}</a>{" "}
              or{" "}
              <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold hover:underline">{SITE.secondaryPhoneDisplay}</a>, explore{" "}
              <Link href="/areas" className="text-[#0B4F6C] font-bold hover:underline">{SITE.city} areas</Link>, or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold hover:underline">book an on-site visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
