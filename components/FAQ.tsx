"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  const faqs = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 }
  ];

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-20">
      <h2 className="text-center text-3xl font-bold">{t.faq.title}</h2>
      <div className="mt-10 space-y-4">
        {faqs.map((faq, index) => (
          <div key={faq.q} className="glass rounded-2xl p-5">
            <button
              onClick={() => setOpen(open === index ? null : index)}
              className="flex w-full items-center justify-between text-left font-semibold"
            >
              {faq.q}
              <span>{open === index ? "−" : "+"}</span>
            </button>
            {open === index && <p className="mt-3 text-sm text-white/65">{faq.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
