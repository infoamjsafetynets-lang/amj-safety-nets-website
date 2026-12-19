import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { LOCATIONS } from "@/lib/constants";

export default function GoogleMap() {
  return (
    <section className="py-12 bg-[#FAFAFA] border-t border-gray-200/70">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200/85 shadow-xs max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full mb-3">
              Service Coverage
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#1F2933] tracking-tight">
              {SITE.address}
            </h2>
            <p className="text-sm text-[#4B5563] mt-2 leading-relaxed max-w-xl">
              {SITE.name} dispatches measuring technicians directly from Kharmanghat across an approximate 50 km radius in Greater {SITE.city}—every listed locality is a mobile service area.
            </p>
            {SITE.hours && <p className="text-xs text-[#4B5563] mt-2 font-semibold">{SITE.hours}</p>}
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full md:w-auto">
            <a
              href={SITE.phoneHref}
              data-track-source="coverage_card"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0B4F6C] hover:bg-[#07384D] text-white font-bold text-sm shadow-sm transition-colors"
            >
              Call {SITE.phoneDisplay}
            </a>
            <Link
              href="/areas"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E8F3F6] hover:bg-[#d6eaf0] text-[#0B4F6C] font-bold text-sm transition-colors"
            >
              View {LOCATIONS.length} Service Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
