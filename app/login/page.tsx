"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { setUser } from "@/lib/store";
import { useLanguage } from "@/components/LanguageProvider";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function signIn() {
    if (!email || !password) return;
    setUser({ name: email.split("@")[0], email });
    router.push("/dashboard");
  }

  return (
    <section className="mx-auto max-w-md px-6 py-20">
      <div className="glass rounded-3xl p-8">
        <h1 className="text-2xl font-bold">{t.auth.loginTitle}</h1>
        <p className="mt-2 text-sm text-white/55">{t.auth.loginSubtitle}</p>

        <label className="mt-6 block text-sm font-semibold">{t.auth.email}</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-brand-500"
        />

        <label className="mt-4 block text-sm font-semibold">{t.auth.password}</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-brand-500"
        />

        <button
          onClick={signIn}
          className="mt-6 w-full rounded-full bg-brand-500 py-3 font-semibold transition hover:bg-brand-600"
        >
          {t.auth.loginCta}
        </button>

        <p className="mt-5 text-center text-sm text-white/55">
          {t.auth.noAccount} {" "}
          <Link href="/signup" className="text-brand-500 hover:underline">
            {t.auth.signup}
          </Link>
        </p>
      </div>
    </section>
  );
}
