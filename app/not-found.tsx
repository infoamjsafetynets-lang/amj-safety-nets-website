import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: `Missing Route | ${SITE.name}`,
  description: `That address is unavailable. Browse ${SITE.name} balcony netting, window cables, and ${SITE.city} locality coverage.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA] border-b border-gray-200/80">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] border border-[#0B4F6C]/20 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          HTTP 404 · Route Missing
        </span>
        <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-[#1F2933] tracking-tight mb-4">
          Page Not Found Here
        </h1>
        <p className="text-base md:text-lg text-[#4B5563] max-w-xl mx-auto leading-relaxed mb-8">
          The link you followed may have been moved or typed incorrectly. Head back to our main screen, inspect our six residential fitment lines, or contact {SITE.proprietor} for a survey in {SITE.city}.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-[#0B4F6C] hover:bg-[#07384D] text-white font-bold rounded-xl shadow-md transition-colors"
          >
            Go to Homepage
          </Link>
          <Link
            href="/areas"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-[#E8F3F6] text-[#0B4F6C] hover:bg-[#d6eaf0] font-bold rounded-xl transition-colors"
          >
            Browse Localities
          </Link>
          <Link
            href="/contact#quote-form"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-[#F26B5B] text-[#1F2933] hover:bg-[#ea5a49] font-extrabold rounded-xl transition-colors"
          >
            Book Home Survey
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-2xs text-left">
          <h2 className="font-heading text-lg font-extrabold text-[#1F2933] mb-4">
            Our Six Protection Options
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/${svc.slug}`}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAFAFA] hover:bg-[#E8F3F6] border border-gray-200/80 hover:border-[#0B4F6C]/35 text-sm font-bold text-[#1F2933] hover:text-[#0B4F6C] transition-colors"
              >
                <span>{svc.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
