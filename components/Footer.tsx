"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-white/50 md:flex-row">
        <p>© {new Date().getFullYear()} RecordAI. {t.footer.rights}</p>
        <div className="flex gap-5">
          <Link href="/recorder" className="hover:text-white">{t.footer.recorder}</Link>
          <Link href="/widget" className="hover:text-white">{t.footer.widget}</Link>
          <a href="https://github.com/prataps9/loom-ai-clone" className="hover:text-white">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
