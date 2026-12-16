import Link from "next/link";
import { SITE } from "@/lib/data/site";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = `Book a Complimentary Site Measurement in ${SITE.city}`,
  subtitle = `Speak with ${SITE.name} to review net mesh samples and SS316 invisible grill wires at your home across ${SITE.serviceRegion}.`,
}: CTABannerProps) {
  return (
    <section className="py-14 bg-[#0B4F6C] relative overflow-hidden border-y border-[#07384D]">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="bg-[#07384D]/80 border border-white/15 rounded-3xl p-8 md:p-10 text-center">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            On-Site Survey · {SITE.city}
          </span>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight">
            {title}
          </h2>
          <p className="text-[#E8F3F6]/90 mb-8 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={SITE.phoneHref}
              id="cta-call-btn"
              data-track-source="cta_banner"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-base md:text-lg rounded-xl shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-95"
            >
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp-btn"
              data-track-source="cta_banner"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold text-base md:text-lg rounded-xl shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-95"
            >
              WhatsApp {SITE.shortName}
            </a>
            <Link
              href="/contact#quote-form"
              id="cta-quote-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#0B4F6C] hover:bg-[#E8F3F6] font-bold text-base md:text-lg rounded-xl transition-all duration-200"
            >
              Request Visit
            </Link>
          </div>
          <p className="mt-6 text-[#E8F3F6]/85 text-xs md:text-sm">
            Secondary Line: {SITE.secondaryPhoneDisplay} · {SITE.serviceRegion}
          </p>
        </div>
      </div>
    </section>
  );
}
