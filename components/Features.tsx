"use client";

import { useLanguage } from "./LanguageProvider";

export default function Features() {
  const { t } = useLanguage();

  const items = [
    { icon: "🎥", title: t.features.screen, text: t.features.screenText },
    { icon: "🤖", title: t.features.ai, text: t.features.aiText },
    { icon: "🧩", title: t.features.widget, text: t.features.widgetText },
    { icon: "🔒", title: t.features.privacy, text: t.features.privacyText },
    { icon: "🌍", title: t.features.language, text: t.features.languageText },
    { icon: "⚡", title: t.features.speed, text: t.features.speedText }
  ];

  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-center text-3xl font-bold md:text-4xl">{t.features.title}</h2>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="glass rounded-2xl p-6 transition hover:bg-white/10">
            <div className="text-3xl">{item.icon}</div>
            <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-sm text-white/65">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
