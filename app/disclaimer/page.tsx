import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Safety Disclaimer | ${SITE.name}`,
  description: `Safe usage advice, load limits, heat precautions, and routine inspection guidance for safety nets and invisible grills.`,
  path: "/disclaimer",
  keywords: ["safety net care disclaimer", "invisible grill usage advice"],
});

export default function DisclaimerPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Disclaimer", url: `${SITE.url}/disclaimer` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Disclaimer", href: "/disclaimer" }]} />

      <section className="py-14 md:py-20 bg-[#0B4F6C] text-white text-center border-b border-[#07384D]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Safety &amp; Care Notice
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Usage Advisory &amp; Disclaimer
          </h1>
          <p className="text-base sm:text-lg text-[#E8F3F6] max-w-2xl mx-auto leading-relaxed">
            Practical safety boundaries and routine check guidance for balconies fitted with nets or SS316 invisible grills.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white p-6 sm:p-10 md:p-12 rounded-2xl shadow-2xs border border-gray-200 space-y-8 text-[#4B5563]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F3F6] text-[#0B4F6C] text-xs sm:text-sm font-bold">
              <span>Effective: December 2026</span>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                1. Role as a Physical Barrier
              </h2>
              <p className="leading-relaxed">
                Safety nets and SS316 invisible grills installed by <strong>{SITE.name}</strong> act as supportive fall-prevention and bird-blocking barriers. They do not replace active adult supervision of young children or pets near open railings and windows.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                2. Load, Heat &amp; Sharp Edge Precautions
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#1F2933]">Do Not Hang Heavy Loads:</strong> Never climb on netting, rest ladders against invisible grill cables, or tie heavy planters and swings onto perimeter cords.
                </li>
                <li>
                  <strong className="text-[#1F2933]">Avoid High Heat:</strong> Keep open flames, incense burners, and hot exhaust ducts away from nylon or HDPE strands.
                </li>
                <li>
                  <strong className="text-[#1F2933]">Protect During Painting:</strong> Alert facade painters or window technicians so sharp tools do not nick tensioned cords or wire coatings.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                3. Periodic Visual Checks
              </h2>
              <p className="leading-relaxed">
                Inspect wall hooks, corner cords, and cable tension periodically—particularly after severe storms or exterior balcony maintenance. Contact us promptly if any section appears loose or damaged.
              </p>
            </div>

            <div className="bg-[#E8F3F6] p-6 rounded-2xl border border-[#0B4F6C]/20 space-y-3">
              <h3 className="font-heading text-lg font-extrabold text-[#1F2933]">
                Request an Anchor or Tension Check
              </h3>
              <p className="text-sm text-[#4B5563]">
                Call {SITE.proprietor} and our {SITE.city} team if you need re-tensioning or repair support.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B4F6C] hover:bg-[#07384D] text-white font-bold text-sm transition-colors"
                >
                  Call {SITE.phoneDisplay}
                </a>
                <a
                  href={SITE.secondaryPhoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#0B4F6C]/30 text-[#0B4F6C] font-bold text-sm"
                >
                  Call {SITE.secondaryPhoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title={`Safety Net & Invisible Grill Support in ${SITE.city}`} />
    </>
  );
}
