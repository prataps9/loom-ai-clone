"use client";

import AppShell from "@/components/AppShell";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";
import { useApp } from "@/lib/store";

export default function SettingsPage() {
  const { t } = useLanguage();
  const { user, videos, logout } = useApp();

  return (
    <AppShell title={t.settings.title}>
      <div className="space-y-5">
        <div className="glass rounded-2xl p-6">
          <h3 className="font-bold">{t.settings.profile}</h3>
          <p className="mt-2 text-sm text-white/60">{user?.name || t.auth.guest}</p>
          <p className="text-sm text-white/45">{user?.email || t.auth.guestEmail}</p>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-bold">{t.settings.language}</h3>
          <div className="mt-4">
            <LanguageSwitcher />
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-bold">{t.settings.privacy}</h3>
          <label className="mt-4 flex items-center gap-3 text-sm">
            <input type="checkbox" defaultChecked className="accent-brand-500" />
            {t.settings.consent}
          </label>
          <label className="mt-3 flex items-center gap-3 text-sm">
            <input type="checkbox" defaultChecked className="accent-brand-500" />
            {t.settings.blur}
          </label>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-bold">{t.settings.danger}</h3>
          <p className="mt-2 text-sm text-white/55">{t.settings.dangerText}</p>
          <button
            onClick={() => {
              localStorage.clear();
              logout();
              location.href = "/";
            }}
            className="mt-4 rounded-xl bg-red-500/20 px-4 py-2 text-sm font-semibold text-red-300 hover:bg-red-500/30"
          >
            {t.settings.clearData}
          </button>
          <p className="mt-3 text-xs text-white/40">{videos.length} {t.settings.savedVideos}</p>
        </div>
      </div>
    </AppShell>
  );
}
