"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { SERVICES } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";
import Logo from "@/components/Logo";

const NAV_START = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
];

const NAV_END = [
  { href: "/areas", label: "Areas" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Guides" },
  { href: "/contact", label: "Contact" },
];

function isNavItemActive(current: string, target: string): boolean {
  if (current === target) return true;
  if (target === "/blog" && current.startsWith("/blog/")) return true;
  if (target === "/areas" && current.startsWith("/safety-nets-")) return true;
  return false;
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" className="w-3.5 h-3.5 text-[#0B4F6C] transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function CallIcon() {
  return (
    <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
      />
    </svg>
  );
}

function DrawerToggleIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d={open ? "M6 18L18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"}
      />
    </svg>
  );
}

function PromoStrip() {
  const expiry = getOfferEndDateDisplay();
  return (
    <div className="hidden md:block bg-[#0B4F6C] text-white text-xs py-2 px-3 border-b border-black/15">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F26B5B] text-[#1F2933] font-extrabold tracking-wide">
          {OFFER.title}
        </span>
        <span className="text-[#E8F3F6] font-medium">
          {OFFER.subtitle}
          {expiry ? ` (until ${expiry})` : ""}
        </span>
        <Link
          href="/contact#quote-form"
          className="text-white hover:text-[#E8F3F6] font-bold underline underline-offset-2 transition-colors"
        >
          Schedule Inspection
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const [drawerRoute, setDrawerRoute] = useState<string | null>(null);
  const [dropdownRoute, setDropdownRoute] = useState<string | null>(null);
  const [elevated, setElevated] = useState(false);
  const current = usePathname();
  const drawerVisible = drawerRoute === current;
  const dropdownVisible = dropdownRoute === current;
  const showPromoStrip = isOfferActive();

  useEffect(() => {
    const handleScroll = () => setElevated(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleWidth = () => {
      if (window.innerWidth >= 1024) setDrawerRoute(null);
    };
    window.addEventListener("resize", handleWidth);
    return () => window.removeEventListener("resize", handleWidth);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        elevated
          ? "bg-white/98 shadow-[0_4px_24px_rgba(31,41,51,0.08)] border-b border-gray-200/80"
          : "bg-white/95 backdrop-blur-md border-b border-gray-100"
      }`}
    >
      {showPromoStrip && <PromoStrip />}

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300 ${
            elevated ? "h-16 md:h-18" : "h-[72px] md:h-20"
          }`}
        >
          <Logo tone="on-light" size="md" priority />

          <nav aria-label="Main header navigation" className="hidden lg:flex items-center gap-6 text-[14.5px] font-semibold text-[#1F2933]">
            {NAV_START.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 transition-colors duration-200 hover:text-[#0B4F6C] ${
                  isNavItemActive(current, item.href) ? "text-[#0B4F6C] font-bold" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="relative group py-2">
              <button
                type="button"
                className="flex items-center gap-1.5 py-1.5 text-[#1F2933] hover:text-[#0B4F6C] transition-colors cursor-pointer font-semibold"
              >
                <span>Services</span>
                <ChevronIcon />
              </button>

              <div className="absolute left-0 top-full pt-2 w-[480px] opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="bg-white rounded-2xl shadow-[0_12px_32px_rgba(31,41,51,0.14)] border border-gray-100 p-3 space-y-2">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-[#0B4F6C] bg-[#E8F3F6] rounded-lg uppercase tracking-wider flex items-center justify-between">
                    <span>All {SERVICES.length} Residential &amp; Turf Systems</span>
                    <Link href="/#services" className="text-[10px] underline">
                      View Grid
                    </Link>
                  </div>
                  <ul className="grid grid-cols-2 gap-1">
                    {SERVICES.map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          href={`/${svc.slug}`}
                          className="px-3 py-2 rounded-xl hover:bg-[#FAFAFA] text-[#1F2933] hover:text-[#0B4F6C] transition-colors text-[13px] font-medium flex items-center justify-between"
                        >
                          <span>{svc.title}</span>
                          <span aria-hidden="true" className="text-xs text-gray-400">›</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {NAV_END.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 transition-colors duration-200 hover:text-[#0B4F6C] ${
                  isNavItemActive(current, item.href) ? "text-[#0B4F6C] font-bold" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3.5">
            <a
              href={SITE.phoneHref}
              data-track-source="header_desktop"
              aria-label={`Phone ${SITE.phoneDisplay}`}
              className="flex items-center gap-2 text-[#1F2933] hover:text-[#0B4F6C] transition-colors py-1.5 group"
            >
              <div className="w-9 h-9 rounded-full bg-[#E8F3F6] border border-[#0B4F6C]/20 flex items-center justify-center text-[#0B4F6C] group-hover:bg-[#0B4F6C] group-hover:text-white transition-all shadow-xs">
                <CallIcon />
              </div>
              <div className="flex flex-col text-left leading-tight">
                <p className="text-[11px] font-bold text-[#0B4F6C] uppercase tracking-wider">{SITE.shortName} Direct</p>
                <p className="text-sm font-bold text-[#1F2933] tracking-tight">{SITE.phoneDisplay}</p>
              </div>
            </a>

            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-sm tracking-wide shadow-sm transition-all duration-200 hover:scale-[1.02]"
            >
              Free Visit
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={SITE.phoneHref}
              data-track-source="header_mobile"
              aria-label={`Phone ${SITE.phoneDisplay}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B4F6C] text-white font-bold text-xs shadow-xs active:scale-95 shrink-0"
            >
              <CallIcon />
              <span>Dial</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerRoute(drawerVisible ? null : current)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#FAFAFA] hover:bg-[#E8F3F6] text-[#1F2933] transition-colors cursor-pointer shrink-0 border border-gray-200"
              aria-label="Open navigation drawer"
              aria-expanded={drawerVisible}
            >
              <DrawerToggleIcon open={drawerVisible} />
            </button>
          </div>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            drawerVisible
              ? "max-h-[85vh] overflow-y-auto opacity-100 border-t border-gray-100 shadow-xl"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <nav aria-label="Mobile drawer links" className="py-4 px-1 space-y-2 bg-white">
            <div className="px-2 pb-1">
              <Logo tone="on-light" size="sm" />
            </div>
            <div className="flex items-center justify-between px-3 py-2 bg-[#E8F3F6] rounded-xl text-[12px] font-semibold text-[#1F2933]">
              <span>{SITE.serviceRegion}</span>
              <span className="text-[#0B4F6C] font-bold shrink-0 ml-2">On-Site Survey</span>
            </div>

            {NAV_START.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl text-[15px] font-bold transition-all ${
                  isNavItemActive(current, item.href)
                    ? "text-[#0B4F6C] bg-[#E8F3F6] border border-[#0B4F6C]/20"
                    : "text-[#1F2933] hover:text-[#0B4F6C] hover:bg-[#FAFAFA]"
                }`}
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-gray-400">›</span>
              </Link>
            ))}

            <div className="rounded-xl border border-gray-100 overflow-hidden bg-[#FAFAFA]">
              <button
                type="button"
                onClick={() => setDropdownRoute(dropdownVisible ? null : current)}
                className="w-full min-h-[46px] flex items-center justify-between px-4 py-2.5 text-[15px] font-bold text-[#1F2933] hover:text-[#0B4F6C] transition-colors cursor-pointer"
              >
                <span>Services ({SERVICES.length})</span>
                <span aria-hidden="true" className="text-[#0B4F6C] font-bold">{dropdownVisible ? "−" : "+"}</span>
              </button>

              {dropdownVisible && (
                <ul className="p-2 flex flex-col gap-1 bg-white border-t border-gray-100">
                  {SERVICES.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/${svc.slug}`}
                        className={`min-h-[40px] flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                          current === `/${svc.slug}`
                            ? "bg-[#E8F3F6] text-[#0B4F6C]"
                            : "text-[#1F2933] hover:text-[#0B4F6C] hover:bg-[#FAFAFA]"
                        }`}
                      >
                        <span>{svc.title}</span>
                        <span aria-hidden="true" className="text-gray-400">›</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {NAV_END.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl text-[15px] font-bold transition-all ${
                  isNavItemActive(current, item.href)
                    ? "text-[#0B4F6C] bg-[#E8F3F6] border border-[#0B4F6C]/20"
                    : "text-[#1F2933] hover:text-[#0B4F6C] hover:bg-[#FAFAFA]"
                }`}
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-gray-400">›</span>
              </Link>
            ))}

            <div className="pt-3 space-y-2.5 border-t border-gray-100">
              <Link
                href="/contact#quote-form"
                className="w-full min-h-[46px] flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F26B5B] text-[#1F2933] font-extrabold text-base shadow-sm"
              >
                Book Site Measurement
              </Link>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source="mobile_drawer"
                  className="min-h-[44px] flex items-center justify-center px-3 py-2.5 rounded-xl bg-[#25D366] text-[#141920] font-bold text-sm"
                >
                  WhatsApp
                </a>
                <a
                  href={SITE.phoneHref}
                  data-track-source="mobile_drawer"
                  className="min-h-[44px] flex items-center justify-center px-3 py-2.5 rounded-xl bg-[#0B4F6C] text-white font-bold text-sm"
                >
                  Dial {SITE.shortName}
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
