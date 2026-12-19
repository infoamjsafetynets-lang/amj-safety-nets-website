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
      ? "h-[38px] w-auto max-w-[180px] object-contain"
      : "h-[40px] sm:h-[44px] lg:h-[50px] w-auto max-w-[190px] sm:max-w-[210px] lg:max-w-[235px] object-contain";

  const frameStyle =
    tone === "on-dark"
      ? "inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm transition-transform group-hover:scale-[1.02]"
      : "inline-flex items-center py-0.5 transition-transform group-hover:scale-[1.02]";

  const emblem = (
    <span className={frameStyle}>
      <Image
        src="/images/logo/amj-logo.webp"
        alt={`${SITE.name} — ${SITE.city}`}
        width={680}
        height={146}
        sizes="(max-width: 640px) 190px, (max-width: 1024px) 210px, 235px"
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
