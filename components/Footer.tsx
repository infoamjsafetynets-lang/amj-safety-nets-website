import Link from "next/link";
import { SERVICES, LOCATIONS } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { getWarrantyLabel } from "@/lib/data/claims";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";
import Logo from "@/components/Logo";

const NAV_ROUTES = [
  { href: "/", label: "Homepage" },
  { href: "/about-us", label: "About AMJ" },
  { href: "/areas", label: "Hyderabad Areas" },
  { href: "/gallery", label: "Photo Showcase" },
  { href: "/projects", label: "Completed Work" },
  { href: "/blog", label: "Guides" },
  { href: "/contact", label: "Book Visit" },
  { href: "/privacy-policy", label: "Privacy Notice" },
  { href: "/terms-and-conditions", label: "Service Terms" },
  { href: "/disclaimer", label: "Usage Disclaimer" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const warrantyTitle = getWarrantyLabel();
  const offerLive = isOfferActive();
  const endDateStr = getOfferEndDateDisplay();

  return (
    <footer className="bg-[#0B4F6C] text-[#E8F3F6]">
      {/* Top CTA Strip */}
      <div className="bg-[#07384D] border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            {offerLive && (
              <div className="inline-flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F26B5B] text-[#1F2933] text-xs font-extrabold tracking-wide">
                  {OFFER.title}
                </span>
                <span className="text-xs font-semibold text-[#E8F3F6]">
                  {OFFER.subtitle}
                  {endDateStr ? ` (until ${endDateStr})` : ""}
                </span>
              </div>
            )}
            <p className="font-heading text-white font-bold text-xl tracking-tight">
              Schedule a free on-site balcony or window survey
            </p>
            <p className="text-[#E8F3F6]/90 text-sm mt-1">
              Proprietor: {SITE.proprietor} · {SITE.serviceRegion}
              {warrantyTitle ? ` · ${warrantyTitle}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-track-source="footer_banner"
              className="flex items-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold rounded-xl transition-all shadow-md text-sm"
            >
              WhatsApp {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.phoneHref}
              data-track-source="footer_banner"
              className="flex items-center gap-2 px-5 py-3 bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold rounded-xl transition-all shadow-md text-sm hover:scale-[1.02]"
            >
              Dial {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="mb-4">
            <Logo tone="on-dark" size="md" />
          </div>
          <p className="text-[#E8F3F6]/90 text-sm leading-relaxed mb-4">{SITE.description}</p>
          <div className="space-y-2 text-sm">
            <p className="text-white font-semibold">Proprietor: {SITE.proprietor}</p>
            {SITE.phones.map((phoneItem) => (
              <a
                key={phoneItem.digits}
                href={phoneItem.telUri}
                data-track-source="footer_contact"
                className="block text-white font-semibold hover:text-[#F26B5B] transition-colors"
              >
                {phoneItem.formatted}{" "}
                <span className="text-xs font-normal text-[#E8F3F6]/80">
                  ({phoneItem.hasWhatsApp ? "Call & WhatsApp" : "Call Only"})
                </span>
              </a>
            ))}
            {SITE.email && (
              <a
                href={SITE.emailHref}
                className="block text-[#E8F3F6] hover:text-white transition-colors break-all"
              >
                {SITE.email}
              </a>
            )}
            <p className="text-[#E8F3F6]/90">{SITE.address}</p>
            {SITE.gstin && <p className="text-xs text-[#E8F3F6]/80">GSTIN: {SITE.gstin}</p>}
            {SITE.udyam && <p className="text-xs text-[#E8F3F6]/80">Udyam: {SITE.udyam}</p>}
          </div>
        </div>

        <nav aria-label="Site directory">
          <p className="font-heading text-white font-semibold mb-4 text-base">Quick Links</p>
          <div className="flex flex-col gap-2">
            {NAV_ROUTES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#E8F3F6]/90 hover:text-white text-sm transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <nav aria-label="Core service links">
          <p className="font-heading text-white font-semibold mb-4 text-base">Core Services</p>
          <div className="flex flex-col gap-2">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/${svc.slug}`}
                className="text-[#E8F3F6]/90 hover:text-white text-sm transition-colors"
              >
                {svc.title}
              </Link>
            ))}
          </div>
        </nav>

        <nav aria-label="Local service coverage">
          <p className="font-heading text-white font-semibold mb-4 text-base">
            <Link href="/areas" className="hover:text-white transition-colors">
              Service Localities
            </Link>
          </p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            {LOCATIONS.map((zone) => (
              <Link
                key={zone.slug}
                href={`/${zone.slug}`}
                className="text-[#E8F3F6]/90 hover:text-white text-sm transition-colors"
              >
                {zone.area}
              </Link>
            ))}
          </div>

          <div className="mt-6 p-3.5 bg-[#07384D] border border-white/15 rounded-xl text-center">
            <p className="text-white font-bold text-sm">{SITE.serviceRegion}</p>
            <p className="text-[#E8F3F6]/85 text-xs mt-1">Mobile technicians · Service zones</p>
            {SITE.hours && <p className="text-[#E8F3F6]/85 text-xs mt-1">{SITE.hours}</p>}
            {SITE.gbpUrl && (
              <a
                href={SITE.gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs text-white underline mt-1.5"
              >
                Map Listing
              </a>
            )}
          </div>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E8F3F6]/90">
          <p>
            © {year} {SITE.name} · Proprietor {SITE.proprietor} · {SITE.city}.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link href="/privacy-policy" className="hover:text-white underline-offset-4 hover:underline">
              Privacy
            </Link>
            <span className="text-white/40">·</span>
            <Link href="/terms-and-conditions" className="hover:text-white underline-offset-4 hover:underline">
              Terms
            </Link>
            <span className="text-white/40">·</span>
            <Link href="/disclaimer" className="hover:text-white underline-offset-4 hover:underline">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
