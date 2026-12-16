import { FAQS } from "@/lib/constants";
import { SITE } from "@/lib/data/site";

interface FAQProps {
  items?: { question: string; answer: string }[];
  title?: string;
}

export default function FAQ({
  items = FAQS as unknown as { question: string; answer: string }[],
  title = "Frequently Asked Questions",
}: FAQProps) {
  return (
    <section className="py-16 md:py-22 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#E8F3F6] text-[#0B4F6C] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Homeowner Answers
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1F2933] tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-[#4B5563] text-sm md:text-base">
            Clear details on site surveys, fitting durations, apartment association rules, and cleaning across {SITE.serviceRegion}.
          </p>
        </div>

        <div className="space-y-3.5">
          {items.map((faq, i) => (
            <details
              key={i}
              className="group bg-[#FAFAFA] border border-gray-200 rounded-2xl overflow-hidden hover:border-[#0B4F6C]/45 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none font-semibold text-[#1F2933] hover:text-[#0B4F6C] transition-colors">
                <span className="text-base">{faq.question}</span>
                <span
                  className="shrink-0 w-8 h-8 rounded-full bg-[#E8F3F6] text-[#0B4F6C] flex items-center justify-center group-open:rotate-180 group-open:bg-[#0B4F6C] group-open:text-white transition-all duration-300"
                  aria-hidden="true"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-5 text-[#4B5563] text-sm leading-relaxed border-t border-gray-100 pt-4 bg-white">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
