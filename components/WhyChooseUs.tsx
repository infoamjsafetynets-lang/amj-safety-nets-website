import Link from "next/link";
import { AMJ_STANDARDS } from "@/lib/constants";
import { SITE } from "@/lib/data/site";

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-22 bg-[#FAFAFA] border-y border-gray-200/70">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-[#0B4F6C] text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-lg">
            <div>
              <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-5">
                AMJ Fitment Approach
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-4">
                Measured On Site Before Any Anchor Is Drilled
              </h2>
              <p className="text-[#E8F3F6]/90 text-sm md:text-base leading-relaxed">
                Balconies, duplex landings, and sliding windows across {SITE.serviceRegion} vary widely in masonry strength and exposure. {SITE.name} evaluates every opening in person first.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-sm shadow-sm transition-transform hover:scale-[1.02]"
              >
                Book Site Survey →
              </Link>
              <Link
                href="/about-us"
                className="text-sm font-semibold text-[#E8F3F6] hover:underline"
              >
                About {SITE.name}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {AMJ_STANDARDS.map((item) => (
              <div
                key={item.code}
                className="bg-white rounded-2xl p-6 border border-gray-200/85 hover:border-[#0B4F6C]/40 shadow-xs hover:shadow-md transition-all"
              >
                <span className="inline-block px-3 py-1 rounded-lg bg-[#E8F3F6] text-[#0B4F6C] font-heading font-extrabold text-xs tracking-wider mb-4">
                  STANDARD {item.code}
                </span>
                <h3 className="font-heading font-bold text-[#1F2933] text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-[#4B5563] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
