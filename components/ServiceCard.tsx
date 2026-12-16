import Link from "next/link";
import Image from "next/image";

type CardInput = {
  title: string;
  description: string;
  slug: string;
  category?: string;
  imagePath?: string;
  imageAlt?: string;
  imagePosition?: string;
  featured?: boolean;
};

export default function ServiceCard(props: CardInput) {
  const pos = props.imagePosition ?? "object-center";
  const ringStyle = props.featured ? "ring-2 ring-[#0B4F6C]/30" : "";

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl overflow-hidden bg-white border border-gray-200/85 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${ringStyle}`}
    >
      <div>
        <Link href={`/${props.slug}`} className="block relative w-full aspect-[16/10] bg-[#E8F3F6] overflow-hidden">
          {props.imagePath ? (
            <Image
              src={props.imagePath}
              alt={props.imageAlt || props.title}
              fill
              className={`object-cover ${pos} group-hover:scale-105 transition-transform duration-500`}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 46vw, 380px"
              loading="lazy"
            />
          ) : null}
          {props.category ? (
            <span className="absolute top-3 left-3 bg-[#0B4F6C]/90 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full z-10">
              {props.category}
            </span>
          ) : null}
          {props.featured ? (
            <span className="absolute top-3 right-3 bg-[#F26B5B] text-[#1F2933] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-sm z-10">
              In Demand
            </span>
          ) : null}
        </Link>

        <div className="p-5 pb-3">
          <Link href={`/${props.slug}`} className="block">
            <h3 className="font-heading font-bold text-[#1F2933] text-lg mb-2 group-hover:text-[#0B4F6C] transition-colors">
              {props.title}
            </h3>
          </Link>
          <p className="text-[#4B5563] text-sm leading-relaxed">{props.description}</p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 mt-2 border-t border-gray-100 flex items-center justify-between gap-2">
        <Link
          href={`/${props.slug}`}
          className="inline-flex items-center gap-1.5 text-[#0B4F6C] hover:text-[#07384D] text-sm font-bold"
        >
          <span>View Details</span>
          <span aria-hidden="true">→</span>
        </Link>

        <Link
          href="/contact#quote-form"
          className="text-[11px] font-bold text-[#0B4F6C] bg-[#E8F3F6] hover:bg-[#0B4F6C] hover:text-white px-2.5 py-1 rounded-full transition-colors"
        >
          Book Survey
        </Link>
      </div>
    </article>
  );
}
