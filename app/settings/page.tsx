"use client";

import { useEffect, useState } from "react";
import { getUser, setUser, clearUser } from "@/lib/store";
import Sidebar from "@/components/Sidebar";
import { useLanguage } from "@/components/LanguageProvider";

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const user = getUser();
    setName(user?.name || "");
    setEmail(user?.email || "");
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <section className="flex-1 px-6 py-10">
        <h1 className="text-3xl font-bold">{t.settings.title}</h1>
        <p className="mt-2 text-white/60">{t.settings.subtitle}</p>

        <div className="glass mt-8 rounded-3xl p-6">
          <h2 className="text-xl font-bold">{t.settings.profile}</h2>

          <label className="mt-5 block text-sm font-semibold">{t.auth.name}</label>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-brand-500"
          />

          <label className="mt-4 block text-sm font-semibold">{t.auth.email}</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-brand-500"
          />

          <button
            onClick={() => setUser({ name, email })}
            className="mt-5 rounded-full bg-brand-500 px-6 py-3 font-semibold transition hover:bg-brand-600"
          >
            {t.settings.save}
          </button>
        </div>

        <div className="glass mt-6 rounded-3xl p-6">
          <h2 className="text-xl font-bold">{t.settings.language}</h2>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setLanguage("en")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold ${
                language === "en" ? "bg-brand-500" : "glass"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage("hi")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold ${
                language === "hi" ? "bg-brand-500" : "glass"
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        <div className="glass mt-6 rounded-3xl p-6">
          <h2 className="text-xl font-bold">{t.settings.privacy}</h2>
          <div className="mt-4 space-y-4">
            <label className="glass flex items-center justify-between rounded-xl p-4 text-sm">
              {t.settings.consent}
              <input type="checkbox" defaultChecked className="accent-brand-500" />
            </label>
            <label className="glass flex items-center justify-between rounded-xl p-4 text-sm">
              {t.settings.blur}
              <input type="checkbox" defaultChecked className="accent-brand-500" />
            </label>
          </div>
        </div>

        <button
          onClick={clearUser}
          className="glass mt-6 rounded-full px-6 py-3 text-sm font-semibold text-red-300"
        >
          {t.settings.logout}
        </button>
      </section>
    </div>
  );
}
