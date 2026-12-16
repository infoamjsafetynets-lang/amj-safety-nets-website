import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import BlogArticleLayout from "@/components/BlogArticleLayout";

export const metadata = buildMetadata({
  title: `How Balcony Net Estimates Are Measured | ${SITE.name}`,
  description: `Learn what factors shape an itemized safety net or invisible grill quote during an on-site visit in ${SITE.city}.`,
  path: "/blog/balcony-safety-nets-price",
});

const FAQS = [
  {
    question: "Why do I need an on-site visit instead of an instant phone total?",
    answer:
      "Corner returns, ceiling offsets, and railing materials affect total square footage and anchoring hardware. Measuring physically ensures your written quote reflects exact balcony dimensions.",
  },
  {
    question: "Do material differences affect the final quote?",
    answer:
      "Yes. Transparent nylon, heavier braided HDPE for pets, and SS316 invisible grill channels each carry different material and hardware costs.",
  },
];

export default function SafetyNetMeasurementGuide() {
  return (
    <BlogArticleLayout
      slug="balcony-safety-nets-price"
      category="Estimation Guide"
      headline="How Balcony Safety Net Estimates Are Measured On Site"
      description={`Factors checked during a site survey—measured span area, material thickness, and structural mounting access in ${SITE.city}.`}
      publishedDate="2026-02-04"
      readTime="4 min read"
      faqs={FAQS}
    >
      <p>
        No two apartment balconies have identical dimensions or mounting surfaces. Giving a fixed total price over a brief phone call often leads to surprise adjustments once an installer arrives. That is why {SITE.name} measures openings physically before issuing a written quote.
      </p>
      <h2>1. Open Elevation Dimensions</h2>
      <p>
        Estimators measure horizontal width across each side of the balcony—accounting for L-shaped returns or curved parapets—multiplied by the clear vertical height from handrail top or slab edge to the overhead RCC beam.
      </p>
      <h2>2. Material &amp; Twine Grade</h2>
      <p>
        Lightweight pigeon-blocking netting differs in cord density from heavy pet containment mesh or SS316 invisible grill cables. Reviewing physical coils on site lets you pick the grade suited to your household.
      </p>
      <h2>3. Mounting Substrate &amp; Framing</h2>
      <p>
        Solid concrete soffits take direct stainless eyelets, whereas wide open ceilings or UPVC window bays may require extra framing alignment. Everything is itemized clearly before drilling begins.
      </p>
      <p>
        Ready to book a survey? Visit our{" "}
        <Link href="/contact#quote-form" className="text-[#0B4F6C] font-semibold underline">
          contact page
        </Link>{" "}
        or call {SITE.phoneDisplay}.
      </p>
    </BlogArticleLayout>
  );
}
