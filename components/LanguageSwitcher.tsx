"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="glass flex rounded-full p-1 text-xs font-semibold">
      <button
        onClick={() => setLanguage("en")}
        className={`rounded-full px-3 py-1.5 ${language === "en" ? "bg-brand-500" : "text-white/60"}`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("hi")}
        className={`rounded-full px-3 py-1.5 ${language === "hi" ? "bg-brand-500" : "text-white/60"}`}
      >
        हिंदी
      </button>
    </div>
  );
}
