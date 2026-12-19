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
      ? "h-[42px] w-auto max-w-[160px] object-contain"
      : "h-[44px] sm:h-[50px] lg:h-[56px] w-auto max-w-[155px] sm:max-w-[180px] lg:max-w-[205px] object-contain";

  const frameStyle =
    tone === "on-dark"
      ? "inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm transition-transform group-hover:scale-[1.02]"
      : "inline-flex items-center py-0.5 transition-transform group-hover:scale-[1.02]";

  const emblem = (
    <span className={frameStyle}>
      <Image
        src="/images/logo/amj-logo.webp"
        alt={`${SITE.name} — ${SITE.city}`}
        width={600}
        height={195}
        sizes="(max-width: 640px) 155px, (max-width: 1024px) 180px, 205px"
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
