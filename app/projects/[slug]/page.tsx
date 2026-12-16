import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findPublishableProject, getPublishableProjects } from "@/lib/data/projects";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

type ProjectRouteParams = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getPublishableProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: ProjectRouteParams }): Promise<Metadata> {
  const { slug } = await params;
  const project = findPublishableProject(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.title} | ${SITE.name}`,
    description: project.description.slice(0, 155),
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: { params: ProjectRouteParams }) {
  const { slug } = await params;
  const project = findPublishableProject(slug);
  if (!project) notFound();

  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Projects", url: `${SITE.url}/projects` },
    { name: project.title, url: `${SITE.url}/projects/${project.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb
        items={[
          { name: "Projects", href: "/projects" },
          { name: project.title, href: `/projects/${project.slug}` },
        ]}
      />

      <article className="py-14 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <header className="space-y-4">
            <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
              {project.locality} · {project.date}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1F2933] tracking-tight">
              {project.title}
            </h1>
            {project.apartmentName ? (
              <p className="text-sm font-semibold text-[#4B5563]">
                Property: {project.apartmentName}
              </p>
            ) : null}
            <p className="text-base text-[#4B5563] leading-relaxed">{project.description}</p>
          </header>

          {project.photos.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.photos.map((photo) => (
                <div key={photo.src} className="rounded-2xl overflow-hidden border border-gray-200 bg-[#E8F3F6]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 480px"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-gray-200 space-y-3">
              <h2 className="font-heading text-lg font-extrabold text-[#1F2933]">
                Materials &amp; Scope
              </h2>
              <ul className="list-disc pl-5 text-sm text-[#4B5563] space-y-1.5">
                {project.materials.map((mat) => (
                  <li key={mat}>{mat}</li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#E8F3F6] border border-[#0B4F6C]/20 space-y-3">
              <h2 className="font-heading text-lg font-extrabold text-[#1F2933]">
                Related Links
              </h2>
              <div className="space-y-2 text-sm font-bold">
                <Link href={`/${project.service}`} className="block text-[#0B4F6C] hover:underline">
                  View {project.serviceTitle} Service →
                </Link>
                <Link href={project.localityRoute} className="block text-[#0B4F6C] hover:underline">
                  Explore {project.locality} Coverage →
                </Link>
                <Link href="/contact#quote-form" className="block text-[#0B4F6C] hover:underline">
                  Book Similar Measurement →
                </Link>
              </div>
            </div>
          </div>

          {project.customerQuote ? (
            <blockquote className="p-6 rounded-2xl bg-[#FAFAFA] border-l-4 border-[#0B4F6C] text-sm text-[#1F2933] italic">
              &ldquo;{project.customerQuote}&rdquo;
            </blockquote>
          ) : null}
        </div>
      </article>

      <CTABanner />
    </>
  );
}
