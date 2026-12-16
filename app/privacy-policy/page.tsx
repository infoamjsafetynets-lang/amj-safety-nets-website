import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Privacy Policy | ${SITE.name}`,
  description: `How ${SITE.name} handles telephone numbers, locality details, and measurement requests in ${SITE.city}, ${SITE.state}.`,
  path: "/privacy-policy",
  keywords: ["amj safety net privacy policy", "customer data notice hyderabad"],
});

export default function PrivacyPolicyPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Privacy Policy", url: `${SITE.url}/privacy-policy` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />

      <section className="py-14 md:py-20 bg-[#0B4F6C] text-white text-center border-b border-[#07384D]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Data Notice
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg text-[#E8F3F6] max-w-2xl mx-auto leading-relaxed">
            How {SITE.name} (Proprietor: {SITE.proprietor}) handles contact details submitted for site measurements in {SITE.serviceRegion}.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white p-6 sm:p-10 md:p-12 rounded-2xl shadow-2xs border border-gray-200 space-y-8 text-[#4B5563]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F3F6] text-[#0B4F6C] text-xs sm:text-sm font-bold">
              <span>Last Updated: December 2026</span>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                1. Information Shared During Inquiries
              </h2>
              <p className="leading-relaxed">
                When you call, send WhatsApp photos, or submit the site visit form on <strong>{SITE.url}</strong>, we collect only the details needed to coordinate your home survey:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#1F2933]">Contact Details:</strong> Your name, mobile number, and email address if you write to us.
                </li>
                <li>
                  <strong className="text-[#1F2933]">Property Area:</strong> Your {SITE.city} locality and optional apartment name so our technician arrives with appropriate hardware samples.
                </li>
                <li>
                  <strong className="text-[#1F2933]">Service Interest:</strong> Which safety net or invisible grill system you asked to review.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                2. Purpose of Collection
              </h2>
              <p className="leading-relaxed">
                Submitted details are used solely to schedule measurement visits, prepare itemized estimates, carry out agreed installations, and answer follow-up support calls.
              </p>
            </div>

            <div className="bg-[#E8F3F6] border-l-4 border-[#0B4F6C] p-5 rounded-r-xl space-y-1.5">
              <h2 className="font-heading text-lg font-extrabold text-[#1F2933]">
                3. No Sale of Customer Records
              </h2>
              <p className="text-sm leading-relaxed text-[#1F2933]">
                {SITE.name} never sells, rents, or shares phone numbers or residential addresses with external marketing lists or unrelated contractors.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-extrabold text-[#1F2933]">
                4. Updates or Deletion Requests
              </h2>
              <p className="leading-relaxed">
                To update or erase your inquiry details, contact {SITE.proprietor} using the channels below:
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

      <CTABanner title={`Need a Measurement Visit in ${SITE.city}?`} />
    </>
  );
}
