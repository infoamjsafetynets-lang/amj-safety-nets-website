import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Terms of Service | ${SITE.name}`,
  description: `On-site measurement rules, quotation approval, building permissions, and installation terms for ${SITE.name} in ${SITE.city}.`,
  path: "/terms-and-conditions",
  keywords: ["amj safety net terms", "safety net installation terms hyderabad"],
});

export default function TermsAndConditionsPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Terms & Conditions", url: `${SITE.url}/terms-and-conditions` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Terms & Conditions", href: "/terms-and-conditions" }]} />

      <section className="py-14 md:py-20 bg-[#0B4F6C] text-white text-center border-b border-[#07384D]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Service Guidelines
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Terms &amp; Service Conditions
          </h1>
          <p className="text-base sm:text-lg text-[#E8F3F6] max-w-2xl mx-auto leading-relaxed">
            How home surveys, material approvals, society access, and installation handovers work at {SITE.name}.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white p-6 sm:p-10 md:p-12 rounded-2xl shadow-2xs border border-gray-200 space-y-8 text-[#4B5563]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F3F6] text-[#0B4F6C] text-xs sm:text-sm font-bold">
              <span>Last Updated: December 2026</span>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                1. General Service Scope
              </h2>
              <p className="leading-relaxed">
                Requesting an inspection or scheduling fitting work with <strong>{SITE.name}</strong> ({SITE.url}), operated by proprietor <strong>{SITE.proprietor}</strong> in {SITE.serviceRegion}, is governed by the baseline conditions below.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                2. Physical Measurement &amp; Approval
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#1F2933]">On-Site Survey:</strong> Technicians inspect balcony or window openings in person and bring net/cable samples before quoting.
                </li>
                <li>
                  <strong className="text-[#1F2933]">Quoted Area:</strong> Estimates reflect actual measured width and height, selected material gauge, and any corner track framing required.
                </li>
                <li>
                  <strong className="text-[#1F2933]">Customer Confirmation:</strong> Drilling and installation start only after you review and approve the written estimate and sample grade.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                3. Apartment Society Clearance &amp; Surfaces
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#1F2933]">Building Entry:</strong> Residents in gated communities should arrange routine society gate passes or facade clearance where required by building management.
                </li>
                <li>
                  <strong className="text-[#1F2933]">Mounting Substrates:</strong> Anchors are fixed into solid concrete slabs, masonry parapets, or structural frames—not brittle glass or hollow false ceilings.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                4. Handover &amp; Support Contact
              </h2>
              <p className="leading-relaxed">
                Upon completion, edge tension, knots, and anchor tightness are checked jointly with the customer. Specific material care notes or post-installation service terms, if any, are confirmed in writing on your quotation.
              </p>
              <div className="bg-[#0B4F6C] text-white p-6 rounded-2xl space-y-2 text-sm">
                <p className="font-extrabold text-base">{SITE.name}</p>
                <p className="text-[#E8F3F6]">Proprietor: {SITE.proprietor} · {SITE.address}</p>
                <p>
                  <span className="text-[#E8F3F6]/80">Phone: </span>
                  <a href={SITE.phoneHref} className="text-white font-bold hover:underline">
                    {SITE.phoneDisplay}
                  </a>{" "}
                  /{" "}
                  <a href={SITE.secondaryPhoneHref} className="text-white font-bold hover:underline">
                    {SITE.secondaryPhoneDisplay}
                  </a>
                </p>
                {SITE.email && (
                  <p>
                    <span className="text-[#E8F3F6]/80">Email: </span>
                    <a href={SITE.emailHref} className="text-white hover:underline">
                      {SITE.email}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title={`Schedule Your Home Survey in ${SITE.city}`} />
    </>
  );
}
