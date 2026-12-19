"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { SITE } from "@/lib/data/site";
import { CLAIMS, getWarrantyLabel } from "@/lib/data/claims";
import { OFFER, isOfferActive } from "@/lib/data/offers";

const SHOWCASE_FRAMES = [
  {
    key: "balcony",
    label: "Balcony Netting",
    src: "/images/amj-balcony-safety-net-hyderabad-6.webp",
    pos: "object-[50%_28%]",
    caption: "Taut polymer mesh fitted vertically along a residential veranda",
  },
  {
    key: "balcony-grills",
    label: "Balcony SS316 Grills",
    src: "/images/amj-balcony-invisible-grill-hyderabad-3.webp",
    pos: "object-center",
    caption: "Vertical stainless cables tensioned neatly inside balcony edge rails",
  },
  {
    key: "window-grills",
    label: "Window SS316 Grills",
    src: "/images/amj-window-invisible-grill-hyderabad-1.webp",
    pos: "object-[50%_28%]",
    caption: "Slim nylon-sheathed steel wires mounted beside sliding glass panes",
  },
  {
    key: "children",
    label: "Child Protection Nets",
    src: "/images/amj-children-safety-net-hyderabad-1.webp",
    pos: "object-[50%_22%]",
    caption: "Close-grid mesh fastened tightly over horizontal balcony rails",
  },
  {
    key: "pets",
    label: "Pet Safety Enclosures",
    src: "/images/amj-pet-safety-net-hyderabad-1.webp",
    pos: "object-center",
    caption: "Full-span polymer netting built for outdoor pet balconies",
  },
  {
    key: "pigeon",
    label: "Pigeon & Utility Nets",
    src: "/images/amj-building-safety-net-hyderabad-1.webp",
    pos: "object-[50%_28%]",
    caption: "Outer apartment openings screened neatly against roosting pigeons",
  },
  {
    key: "hangers",
    label: "Ceiling Cloth Hangers",
    src: "/images/amj-cloth-hanger-hyderabad-2.webp",
    pos: "object-center",
    caption: "Pulley ceiling drying rods keeping narrow balcony walkways clear",
  },
  {
    key: "spikes",
    label: "Anti-Bird Spikes",
    src: "/images/amj-bird-spikes-hyderabad-1.webp",
    pos: "object-[50%_26%]",
    caption: "Blunt bird deterrent strips shielding outdoor sills and AC tops",
  },
];

function SlideArrow({ direction }: { direction: "left" | "right" }) {
  const d = direction === "left" ? "M15.75 19.5L8.25 12l7.5-7.5" : "M8.25 4.5l7.5 7.5-7.5 7.5";
  return (
    <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

function HeroSlideImage({
  src,
  alt,
  pos,
  isFirst,
  active,
}: {
  src: string;
  alt: string;
  pos?: string;
  isFirst: boolean;
  active: boolean;
}) {
  const opacityCls = active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none";
  return (
    <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${opacityCls}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover ${pos ?? "object-center"}`}
        priority={isFirst}
        loading={isFirst ? "eager" : "lazy"}
        sizes="100vw"
      />
    </div>
  );
}

export default function HeroSlider() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [busy, setBusy] = useState(false);
  const [preloadNext, setPreloadNext] = useState(false);
  const showOffer = isOfferActive();
  const warrantyTxt = getWarrantyLabel();
  const offerHeading = OFFER.title;
  const offerDetail = OFFER.subtitle;
  const regionLabel = SITE.serviceRegion;
  const { rating, reviewCount, installationCount, yearsInBusiness } = CLAIMS;
  const hasScore = rating !== null && reviewCount !== null;

  const jumpTo = useCallback(
    (target: number) => {
      if (busy) return;
      setPreloadNext(true);
      setBusy(true);
      setSlideIdx((target + SHOWCASE_FRAMES.length) % SHOWCASE_FRAMES.length);
      setTimeout(() => setBusy(false), 500);
    },
    [busy]
  );

  const stepForward = useCallback(() => jumpTo(slideIdx + 1), [slideIdx, jumpTo]);

  useEffect(() => {
    const warmTimer = setTimeout(() => setPreloadNext(true), 2500);
    const timerId = setInterval(stepForward, 4200);
    return () => {
      clearTimeout(warmTimer);
      clearInterval(timerId);
    };
  }, [stepForward]);

  return (
    <section className="relative w-full overflow-hidden bg-[#0B4F6C] min-h-[530px] md:min-h-[600px]">
      {SHOWCASE_FRAMES.map((item, idx) => {
        const visible = idx === slideIdx;
        const upcoming = preloadNext && idx === (slideIdx + 1) % SHOWCASE_FRAMES.length;
        if (!visible && !upcoming) return null;
        return (
          <HeroSlideImage
            key={item.key}
            src={item.src}
            alt={item.caption}
            pos={item.pos}
            isFirst={idx === 0}
            active={visible}
          />
        );
      })}

      <div className="absolute inset-0 bg-gradient-to-r from-[#07384D]/55 via-[#07384D]/18 via-50% to-transparent z-20 pointer-events-none" />

      <button
        type="button"
        aria-label="Earlier image"
        onClick={() => jumpTo(slideIdx - 1)}
        className="hidden sm:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full bg-[#07384D]/80 hover:bg-[#F26B5B] text-white hover:text-[#1F2933] border border-white/25 backdrop-blur-sm transition-all duration-200 cursor-pointer"
      >
        <SlideArrow direction="left" />
      </button>

      <button
        type="button"
        aria-label="Following image"
        onClick={() => jumpTo(slideIdx + 1)}
        className="hidden sm:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center rounded-full bg-[#07384D]/80 hover:bg-[#F26B5B] text-white hover:text-[#1F2933] border border-white/25 backdrop-blur-sm transition-all duration-200 cursor-pointer"
      >
        <SlideArrow direction="right" />
      </button>

      <div className="relative z-20 max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col items-start justify-center min-h-[530px] md:min-h-[600px]">
        <article className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <p className="inline-flex items-center gap-2 bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold px-3.5 py-1.5 rounded-full">
              <span>{regionLabel}</span>
              {hasScore && <span>· {rating}/5 ({reviewCount})</span>}
              {installationCount !== null && <span>· {installationCount}+ Homes</span>}
              {yearsInBusiness !== null && <span>· {yearsInBusiness}+ Yrs</span>}
            </p>

            {Boolean(warrantyTxt) && (
              <Link
                href="/terms-and-conditions"
                className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors"
              >
                {warrantyTxt}
              </Link>
            )}

            {showOffer && (
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-1.5 bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] text-xs font-extrabold px-3.5 py-1.5 rounded-full transition-colors shadow-sm"
              >
                <span>{offerHeading}</span>
                <span>{offerDetail}</span>
              </Link>
            )}
          </div>

          <p className="mb-3" aria-live="polite" aria-atomic="true">
            <span className="inline-block bg-[#07384D]/85 border border-[#E8F3F6]/35 text-[#E8F3F6] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
              {SHOWCASE_FRAMES[slideIdx].label}
            </span>
          </p>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] mb-5 tracking-tight drop-shadow-[0_2px_10px_rgba(7,56,77,0.75)]">
            Balcony Netting &amp; Cable Grills Across{" "}
            <span className="text-[#E8F3F6] underline decoration-[#F26B5B] decoration-4 underline-offset-8">
              {SITE.city}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-white mb-8 leading-relaxed max-w-xl drop-shadow-[0_1px_6px_rgba(7,56,77,0.85)]">
            {SITE.name} fits balcony, child, pet, monkey, duct, and sports nets alongside SS316 invisible grills, anti-bird spikes, and ceiling cloth hangers across {SITE.city}.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 w-full sm:w-auto">
            <a
              href={SITE.phoneHref}
              id="hero-call-btn"
              data-track-source="hero_primary"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#F26B5B] hover:bg-[#ea5a49] text-[#1F2933] font-extrabold text-base sm:text-lg rounded-xl shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-95"
            >
              Dial {SITE.phoneDisplay}
            </a>
            <Link
              href="/#services"
              id="hero-services-btn"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-[#0B4F6C] hover:bg-[#E8F3F6] font-bold text-base sm:text-lg rounded-xl transition-all duration-200"
            >
              Explore All Services ↓
            </Link>
            <Link
              href="/contact#quote-form"
              id="hero-quote-btn"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#07384D]/85 hover:bg-[#07384D] text-white border border-white/25 font-bold text-base sm:text-lg rounded-xl transition-all duration-200"
            >
              Book Visit →
            </Link>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-8 text-white text-xs sm:text-sm font-semibold drop-shadow-[0_1px_6px_rgba(7,56,77,0.85)]">
            {["On-Site Measuring", "Compare Coils & Wires", "RCC Concrete Hooks", "Zero-Pressure Quote"].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F26B5B]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <nav aria-label="Slide selector" className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-1.5">
        {SHOWCASE_FRAMES.map((s, idx) => (
          <button
            key={s.key}
            type="button"
            onClick={() => jumpTo(idx)}
            aria-label={`Select ${s.label} photo`}
            className="min-w-[24px] min-h-[24px] flex items-center justify-center cursor-pointer"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                idx === slideIdx ? "w-6 bg-[#F26B5B]" : "w-2 bg-white/55 hover:bg-white/85"
              }`}
            />
          </button>
        ))}
      </nav>
    </section>
  );
}
