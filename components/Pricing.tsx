"use client";

import { useLanguage } from "./LanguageProvider";

export default function Pricing() {
  const { t } = useLanguage();

  const plans = [
    { name: t.pricing.free, price: "₹0", features: [t.pricing.free1, t.pricing.free2, t.pricing.free3] },
    { name: t.pricing.pro, price: "₹499", featured: true, features: [t.pricing.pro1, t.pricing.pro2, t.pricing.pro3] },
    { name: t.pricing.business, price: "₹1,999", features: [t.pricing.business1, t.pricing.business2, t.pricing.business3] }
  ];

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-center text-3xl font-bold md:text-4xl">{t.pricing.title}</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-3xl p-7 ${plan.featured ? "glass glow border-brand-500/50" : "glass"}`}
          >
            <h3 className="text-lg font-bold">{plan.name}</h3>
            <p className="mt-3 text-4xl font-black">
              {plan.price}
              <span className="text-sm font-normal text-white/50">/{t.pricing.month}</span>
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              {plan.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>
            <button className="mt-7 w-full rounded-full bg-brand-500 py-3 font-semibold transition hover:bg-brand-600">
              {t.pricing.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
