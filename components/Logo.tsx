import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/data/site";

type BrandMarkProps = {
  tone?: "on-light" | "on-dark";
  size?: "sm" | "md";
  href?: string;
  priority?: boolean;
};

export default function Logo({
  tone = "on-light",
  size = "md",
  href = "/",
  priority = false,
}: BrandMarkProps) {
  const imgSizing =
    size === "sm"
      ? "h-[40px] w-auto max-w-[164px] object-contain"
      : "h-[44px] sm:h-[48px] lg:h-[52px] w-auto max-w-[175px] sm:max-w-[205px] lg:max-w-[225px] object-contain";

  const frameStyle =
    tone === "on-dark"
      ? "inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm transition-transform group-hover:scale-[1.02]"
      : "inline-flex items-center transition-transform group-hover:scale-[1.02]";

  const emblem = (
    <span className={frameStyle}>
      <Image
        src="/images/logo/amj-logo-PLACEHOLDER.svg"
        alt={`${SITE.name} — ${SITE.city}`}
        width={360}
        height={88}
        priority={priority}
        className={imgSizing}
      />
    </span>
  );

  if (!href) return emblem;

  return (
    <Link
      href={href}
      className="inline-flex items-center group focus:outline-hidden shrink-0"
      aria-label={`${SITE.name} homepage`}
    >
      {emblem}
    </Link>
  );
}
