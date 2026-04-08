"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { FAQS } from "@/lib/site-data";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F5F5F5]">
      <div className="mx-auto max-w-[900px] px-5 lg:px-12 py-20 lg:py-24">
        <div className="text-center">
          <div className="font-[family-name:var(--font-bebas)] text-[20px] uppercase tracking-wider text-[#101010]">
            Frequently Asked Questions
          </div>
          <div className="mx-auto mt-2 mb-6 h-[3px] w-12 bg-[#004AAD]" aria-hidden="true" />
          <h2 className="font-[family-name:var(--font-bebas)] text-[40px] sm:text-[44px] lg:text-[48px] leading-[1.08] uppercase font-medium text-[#1D1D1D]">
            Got Questions? We&apos;ve Got Answers
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.question} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left"
                  aria-expanded={open}
                >
                  <span className="font-[family-name:var(--font-bebas)] text-[20px] sm:text-[22px] uppercase text-[#1D1D1D]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center text-white ${
                      open ? "bg-[#004AAD]" : "bg-[#1D1D1D]"
                    }`}
                  >
                    {open ? <MinusIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />}
                  </span>
                </button>
                {open && (
                  <div className="px-6 pb-6 -mt-1 font-[family-name:var(--font-roboto)] text-[16px] leading-[28px] text-[#7A7A7A]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
