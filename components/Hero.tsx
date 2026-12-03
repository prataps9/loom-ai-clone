"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 pt-16 text-center">
      <span className="glass inline-flex rounded-full px-4 py-2 text-xs font-medium text-brand-500">
        {t.hero.badge}
      </span>

      <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
        {t.hero.title}
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65">
        {t.hero.subtitle}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/recorder"
          className="glow rounded-full bg-brand-500 px-7 py-3 font-semibold transition hover:bg-brand-600"
        >
          {t.hero.primary}
        </Link>
        <Link
          href="/widget"
          className="glass rounded-full px-7 py-3 font-semibold transition hover:bg-white/10"
        >
          {t.hero.secondary}
        </Link>
      </div>

      <div className="glass mx-auto mt-14 max-w-5xl rounded-3xl p-4">
        <div className="rounded-2xl bg-gradient-to-br from-brand-500/25 via-transparent to-sky-500/20 p-10">
          <div className="mx-auto max-w-3xl rounded-xl border border-white/10 bg-black/50 p-6 text-left">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>
            <div className="h-3 w-1/3 rounded bg-white/20" />
            <div className="mt-4 h-3 w-2/3 rounded bg-white/10" />
            <div className="mt-4 h-32 rounded-lg bg-white/5" />
          </div>
        </div>
      </div>
    </section>
  );
}
