"use client";
import { useState, useEffect } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkOffset = () => setVisible(window.scrollY > 280);
    window.addEventListener("scroll", checkOffset, { passive: true });
    return () => window.removeEventListener("scroll", checkOffset);
  }, []);

  const backUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={backUp}
      aria-label="Jump back to page top"
      className={`group fixed bottom-5 left-4 md:bottom-6 md:left-6 z-40 w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#0B4F6C] hover:bg-[#07384D] text-white flex items-center justify-center transition-all duration-300 shadow-[0_4px_18px_rgba(11,79,108,0.35)] hover:scale-110 active:scale-95 cursor-pointer border border-white/30 ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-6 pointer-events-none"
      }`}
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
      </svg>
    </button>
  );
}
