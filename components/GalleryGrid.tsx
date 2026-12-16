"use client";
import Image from "next/image";
import { useState } from "react";

export type GalleryPhotoItem = {
  id: number;
  title: string;
  cat: string;
  path: string;
  alt: string;
  pos?: string;
};

export default function GalleryGrid({ items }: { items: GalleryPhotoItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categoryList = ["All", ...Array.from(new Set(items.map((entry) => entry.cat)))];
  const filteredPhotos =
    selectedCategory === "All"
      ? items
      : items.filter((entry) => entry.cat === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="space-y-3 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">
          Filter AMJ Safety Net Reference Setups
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categoryList.map((label) => {
            const isCurrent = selectedCategory === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedCategory(label)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  isCurrent
                    ? "bg-[#0B4F6C] text-white border-[#0B4F6C] shadow-sm"
                    : "bg-white text-[#1F2933] border-gray-200 hover:border-[#0B4F6C]/45 hover:bg-[#E8F3F6]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredPhotos.map((photo) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#0B4F6C]/35"
          >
            <div className="relative aspect-[4/3] w-full bg-[#E8F3F6]">
              <Image
                src={photo.path}
                alt={photo.alt}
                fill
                className={`object-cover ${photo.pos ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
              />
            </div>
            <figcaption className="border-t border-gray-100 px-5 py-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0B4F6C] bg-[#E8F3F6] px-2.5 py-0.5 rounded-full mb-1.5">
                {photo.cat}
              </span>
              <p className="text-sm font-extrabold text-[#1F2933]">{photo.title}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
