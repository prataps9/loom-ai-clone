"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { useApp } from "@/lib/store";

export default function AppShell({ title, children }: { title: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { user, logout } = useApp();

  const links = [
    { href: "/dashboard", label: t.nav.dashboard, icon: "🏠" },
    { href: "/library", label: t.nav.library, icon: "🎬" },
    { href: "/recorder", label: t.nav.recorder, icon: "🎥" },
    { href: "/editor", label: t.nav.editor, icon: "✂️" },
    { href: "/settings", label: t.nav.settings, icon: "⚙️" }
  ];

  return (
    <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
      <aside className="glass sticky top-24 hidden h-fit w-60 rounded-2xl p-4 md:block">
        <p className="px-3 text-xs font-semibold uppercase tracking-wider text-white/40">
          {t.nav.workspace}
        </p>
        <nav className="mt-3 space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                pathname === link.href ? "bg-brand-500 text-white" : "text-white/70 hover:bg-white/10"
              }`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-6 border-t border-white/10 pt-4">
          <p className="truncate text-sm font-semibold">{user?.name || t.auth.guest}</p>
          <p className="truncate text-xs text-white/45">{user?.email || t.auth.guestEmail}</p>
          <button
            onClick={logout}
            className="mt-3 w-full rounded-xl bg-white/10 py-2 text-xs font-semibold hover:bg-white/20"
          >
            {t.auth.logout}
          </button>
        </div>
      </aside>

      <section className="min-w-0 flex-1">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
          <Link
            href="/recorder"
            className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold hover:bg-brand-600"
          >
            + {t.nav.newRecording}
          </Link>
        </div>
        {children}
      </section>
    </div>
  );
}
