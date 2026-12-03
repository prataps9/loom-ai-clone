"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function SearchBar({
  value,
  onChange
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const { t } = useLanguage();
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`glass flex items-center gap-3 rounded-full px-5 py-3 transition ${
        focused ? "border-brand-500/60" : ""
      }`}
    >
      <span>🔍</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={t.library.search}
        className="w-full bg-transparent text-sm outline-none placeholder:text-white/40"
      />
    </div>
  );
}
