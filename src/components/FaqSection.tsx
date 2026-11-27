import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { FAQS } from '../data/siteContent';

export function FaqSection() {
  // Reference layout opens the 1st FAQ item by default
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="border-t border-[#dbe2e9] bg-[#ebf3fa]/45 py-16 sm:py-24">
      <div className="mx-auto w-[90%] max-w-[920px]">
        <div className="text-center">
          <p className="text-[13px] font-bold uppercase tracking-[3px] text-[#234877]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="font-serif-display mt-3 text-[34px] leading-[1.18] text-[#131e2b] sm:text-[48px] lg:text-[56px]">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-[17px] text-[#5f6a77] sm:text-[20px]">
            Clarity on eligibility, confidentiality, consultation formats, and scope of advisory.
          </p>
        </div>

        {/* Exact Reference Accordion Geometry (10px rounded cards) in Original palette */}
        <div className="mt-12 space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[10px] border border-[#dbe2e9] bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors ${
                    isOpen
                      ? 'rounded-t-[10px] bg-[#d6ecf9]/35'
                      : 'rounded-[10px] bg-white hover:bg-[#ebf3fa]/60'
                  }`}
                >
                  <span
                    className={`font-serif-display text-[18px] leading-[1.35] sm:text-[20px] ${
                      isOpen ? 'text-[#234877]' : 'text-[#131e2b]'
                    }`}
                  >
                    {item.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#234877]" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#234877]" />
                  )}
                </button>

                {isOpen && (
                  <div className="rounded-b-[10px] border-t border-[#dbe2e9] bg-white px-6 py-5 text-[16px] leading-[1.65] text-[#5f6a77]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#consultation"
            className="cta-elevate inline-block px-9 py-5 text-[15px] font-bold uppercase tracking-[2px] sm:text-[17px]"
          >
            REQUEST A CONSULTATION
          </a>
        </div>
      </div>
    </section>
  );
}
