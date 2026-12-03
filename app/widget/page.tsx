"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function WidgetPage() {
  const { t } = useLanguage();

  const snippet = `<script src="https://your-domain.com/widget.js" defer></script>`;

  return (
    <section className="mx-auto max-w-4xl px-6 py-14">
      <h1 className="text-3xl font-bold md:text-4xl">{t.widget.title}</h1>
      <p className="mt-3 text-white/65">{t.widget.subtitle}</p>

      <div className="glass mt-8 rounded-3xl p-6">
        <h2 className="font-bold">{t.widget.embed}</h2>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-black/60 p-4 text-sm text-brand-500">{snippet}</pre>
        <p className="mt-4 text-sm text-white/60">{t.widget.note}</p>
      </div>

      <div className="glass mt-8 rounded-3xl p-6">
        <h2 className="font-bold">{t.widget.preview}</h2>
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-10">
          <button className="fixed bottom-6 right-6 z-50 rounded-full bg-brand-500 px-5 py-3 font-semibold shadow-lg">
            🎥 {t.widget.button}
          </button>
        </div>
      </div>
    </section>
  );
}
