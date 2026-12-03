"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070d]/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500">R</span>
          RecordAI
        </Link>

        <div className="hidden items-center gap-6 text-sm text-white/70 lg:flex">
          <Link href="/dashboard" className="hover:text-white">{t.nav.dashboard}</Link>
          <Link href="/library" className="hover:text-white">{t.nav.library}</Link>
          <Link href="/editor" className="hover:text-white">{t.nav.editor}</Link>
          <a href="/#features" className="hover:text-white">{t.nav.features}</a>
          <a href="/#pricing" className="hover:text-white">{t.nav.pricing}</a>
          <Link href="/widget" className="hover:text-white">{t.nav.widget}</Link>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href="/recorder"
            className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold transition hover:bg-brand-600"
          >
            {t.nav.start}
          </Link>
        </div>
      </nav>
    </header>
  );
}
