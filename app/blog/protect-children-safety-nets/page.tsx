import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import BlogArticleLayout from "@/components/BlogArticleLayout";

export const metadata = buildMetadata({
  title: `Childproofing Balconies & Stairs | ${SITE.name}`,
  description: `Practical steps for securing balcony railings, duplex staircases, and sliding windows for toddlers in ${SITE.city}.`,
  path: "/blog/protect-children-safety-nets",
});

const FAQS = [
  {
    question: "Can balcony nets be installed over existing glass railings?",
    answer:
      "Yes. Anchor hardware attaches to surrounding concrete walls and overhead soffits so zero weight or drilling touches the tempered glass panels.",
  },
  {
    question: "Do indoor staircase nets require drilling into teak wood handrails?",
    answer:
      "Where timber rails or metal spindles allow neat cord lacing, installers wrap border lines cleanly around vertical balusters to minimize surface marks.",
  },
];

export default function ChildproofingSafetyNetsGuide() {
  return (
    <BlogArticleLayout
      slug="protect-children-safety-nets"
      category="Family Safety"
      headline="Childproofing Apartment Balconies, Windows & Duplex Stairs"
      description={`Checklist for closing gaps across balcony railings, indoor staircases, and bedroom windows in ${SITE.city}.`}
      publishedDate="2026-02-26"
      readTime="4 min read"
      faqs={FAQS}
    >
      <p>
        Before toddlers begin climbing patio chairs or exploring upper floors, a quick walkthrough of your home highlights three common drop zones: open balcony rails, sliding bedroom windows near beds, and indoor duplex staircase balusters.
      </p>
      <h2>1. Floor-to-Ceiling Balcony Enclosures</h2>
      <p>
        Full-height netting eliminates climbable footholds along horizontal metal bars and closes open headroom above glass balustrades.
      </p>
      <h2>2. Indoor Duplex Stairwells</h2>
      <p>
        Soft{" "}
        <Link href="/children-safety-nets" className="text-[#0B4F6C] font-semibold underline">
          children safety nets
        </Link>{" "}
        wrap open stair landings neatly without darkening indoor hallways.
      </p>
      <h2>3. Sliding Window Protection</h2>
      <p>
        Pairing bedroom windows with{" "}
        <Link href="/window-invisible-grills" className="text-[#0B4F6C] font-semibold underline">
          window invisible grills
        </Link>{" "}
        lets fresh air circulate safely while keeping supervision straightforward.
      </p>
    </BlogArticleLayout>
  );
}
