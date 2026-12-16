import Image from "next/image";
import Link from "next/link";
import { getPublishableProjects } from "@/lib/data/projects";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Completed Projects | ${SITE.name}`,
  description: `Completed balcony safety net and SS316 invisible grill work by ${SITE.name} in ${SITE.city}, ${SITE.state}.`,
  path: "/projects",
  keywords: [
    "amj safety net projects",
    "hyderabad balcony net installations",
    "invisible grill work hyderabad",
  ],
});

export default function ProjectsPage() {
  const published = getPublishableProjects();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Projects", url: `${SITE.url}/projects` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Projects", href: "/projects" }]} />

      <section className="py-16 md:py-20 bg-[#0B4F6C] text-white text-center border-b border-[#07384D]">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Field Work Log
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            {SITE.city} Installation Archive
          </h1>
          <p className="text-lg text-[#E8F3F6] max-w-2xl mx-auto leading-relaxed">
            Real job summaries and field photography from {SITE.name}—published strictly with resident approval.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          {published.length === 0 ? (
            <div className="max-w-2xl mx-auto bg-[#FAFAFA] rounded-3xl p-8 md:p-10 border border-gray-200 text-center space-y-5">
              <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                Archive Updating
              </span>
              <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#1F2933]">
                Project photos coming soon
              </h2>
              <p className="text-sm md:text-base text-[#4B5563] leading-relaxed">
                We only publish authentic {SITE.name} job photography after completing installations with written customer consent. Meanwhile, you can inspect sample mesh coils and SS316 wires directly at your home during a free visit in {SITE.city}.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={SITE.phoneHref}
                  data-track-source="projects_empty"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#0B4F6C] hover:bg-[#07384D] text-white font-bold text-sm transition-colors"
                >
                  Call {SITE.phoneDisplay}
                </a>
                <a
                  href={SITE.secondaryPhoneHref}
                  data-track-source="projects_empty_secondary"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white border border-[#0B4F6C]/30 text-[#0B4F6C] hover:bg-[#E8F3F6] font-bold text-sm transition-colors"
                >
                  Call {SITE.secondaryPhoneDisplay}
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source="projects_empty"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold text-sm transition-colors"
                >
                  WhatsApp Us
                </a>
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-sm transition-colors"
                >
                  Request Free Quote
                </Link>
              </div>
              <p className="text-xs text-[#4B5563] pt-2">
                Browse{" "}
                <Link href="/gallery" className="text-[#0B4F6C] font-bold hover:underline">
                  reference netting &amp; grill profiles
                </Link>{" "}
                or explore our{" "}
                <Link href="/balcony-safety-nets" className="text-[#0B4F6C] font-bold hover:underline">
                  six core services
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {published.map((proj) => {
                const cover = proj.photos[0];
                return (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="group rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs hover:shadow-lg transition-all"
                  >
                    {cover ? (
                      <div className="relative aspect-[4/3] w-full bg-[#E8F3F6]">
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    ) : null}
                    <div className="p-5 space-y-2">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0B4F6C] bg-[#E8F3F6] px-2.5 py-0.5 rounded-full">
                        {proj.locality} · {proj.serviceTitle}
                      </span>
                      <h2 className="font-heading text-lg font-extrabold text-[#1F2933] group-hover:text-[#0B4F6C] transition-colors">
                        {proj.title}
                      </h2>
                      <p className="text-sm text-[#4B5563] line-clamp-2">{proj.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
