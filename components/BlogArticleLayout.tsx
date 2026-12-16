import type { ReactNode } from "react";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { generateArticleSchemaOrBlog, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema-helpers";
import Breadcrumb from "@/components/Breadcrumb";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";

type GuideLayoutProps = {
  slug: string;
  category: string;
  headline: string;
  description: string;
  publishedDate: string;
  readTime: string;
  children: ReactNode;
  faqs: { question: string; answer: string }[];
};

export default function BlogArticleLayout({
  slug,
  category,
  headline,
  description,
  publishedDate,
  readTime,
  children,
  faqs,
}: GuideLayoutProps) {
  const canonicalUrl = `${SITE.url}/blog/${slug}`;
  const schemas = [
    generateBreadcrumbSchema([
      { name: "Home", url: SITE.url },
      { name: "Guides", url: `${SITE.url}/blog` },
      { name: headline, url: canonicalUrl },
    ]),
    generateArticleSchemaOrBlog({
      title: headline,
      description,
      url: canonicalUrl,
      datePublished: publishedDate,
      dateModified: publishedDate,
    }),
    ...(faqs.length > 0 ? [generateFAQSchema(faqs)] : []),
  ];

  return (
    <>
      {schemas.map((node, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
        />
      ))}

      <Breadcrumb
        items={[
          { name: "Guides", href: "/blog" },
          { name: headline, href: `/blog/${slug}` },
        ]}
      />

      <article className="py-14 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <header className="mb-8 pb-6 border-b border-gray-200">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full">
                {category}
              </span>
              <time dateTime={publishedDate} className="text-xs font-semibold text-[#4B5563]">
                {publishedDate}
              </time>
              <span className="text-xs font-semibold text-[#4B5563]">· {readTime}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1F2933] leading-tight tracking-tight mb-4">
              {headline}
            </h1>
            <p className="text-base text-[#4B5563] leading-relaxed">{description}</p>
          </header>

          <div className="prose prose-gray prose-headings:font-heading prose-headings:font-extrabold prose-headings:text-[#1F2933] prose-h2:text-2xl prose-h3:text-xl max-w-none text-[#4B5563] space-y-6">
            {children}
          </div>

          <aside className="mt-10 p-6 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/20 space-y-3">
            <p className="font-heading text-lg font-extrabold text-[#1F2933]">
              Arrange an On-Site Measurement in {SITE.city}
            </p>
            <p className="text-sm text-[#4B5563]">
              Call {SITE.proprietor} directly on{" "}
              <a href={SITE.phoneHref} className="text-[#0B4F6C] font-bold underline">
                {SITE.phoneDisplay}
              </a>{" "}
              or{" "}
              <a href={SITE.secondaryPhoneHref} className="text-[#0B4F6C] font-bold underline">
                {SITE.secondaryPhoneDisplay}
              </a>
              , or{" "}
              <Link href="/contact#quote-form" className="text-[#0B4F6C] font-bold underline">
                book a free survey online
              </Link>
              .
            </p>
          </aside>
        </div>
      </article>

      {faqs.length > 0 && <FAQ items={faqs} title="Guide Questions" />}
      <CTABanner />
    </>
  );
}
