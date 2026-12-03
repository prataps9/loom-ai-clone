"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";

const links = [
  { href: "/dashboard", key: "dashboard", icon: "🏠" },
  { href: "/library", key: "library", icon: "🎬" },
  { href: "/recorder", key: "newRecording", icon: "🎥" },
  { href: "/editor", key: "editor", icon: "✂️" },
  { href: "/settings", key: "settings", icon: "⚙️" }
];

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-black/25 p-5 lg:block">
      <Link href="/" className="mb-8 flex items-center gap-2 font-bold">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500">R</span>
        RecordAI
      </Link>

      <nav className="space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
              pathname === link.href
                ? "bg-brand-500/20 text-white"
                : "text-white/60 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span>{link.icon}</span>
            {t.sidebar[link.key as keyof typeof t.sidebar]}
          </Link>
        ))}
      </nav>

      <div className="glass mt-8 rounded-2xl p-4">
        <p className="text-sm font-semibold">{t.sidebar.upgrade}</p>
        <p className="mt-1 text-xs text-white/55">{t.sidebar.upgradeText}</p>
        <Link
          href="/signup"
          className="mt-3 block rounded-full bg-brand-500 px-4 py-2 text-center text-xs font-semibold"
        >
          {t.sidebar.upgradeCta}
        </Link>
      </div>
    </aside>
  );
}
