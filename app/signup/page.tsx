"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { setUser } from "@/lib/store";
import { useLanguage } from "@/components/LanguageProvider";

export default function SignupPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function createAccount() {
    if (!name || !email || !password) return;
    setUser({ name, email });
    router.push("/dashboard");
  }

  return (
    <section className="mx-auto max-w-md px-6 py-20">
      <div className="glass rounded-3xl p-8">
        <h1 className="text-2xl font-bold">{t.auth.signupTitle}</h1>
        <p className="mt-2 text-sm text-white/55">{t.auth.signupSubtitle}</p>

        <label className="mt-6 block text-sm font-semibold">{t.auth.name}</label>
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

        <label className="mt-4 block text-sm font-semibold">{t.auth.password}</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-brand-500"
        />

        <button
          onClick={createAccount}
          className="mt-6 w-full rounded-full bg-brand-500 py-3 font-semibold transition hover:bg-brand-600"
        >
          {t.auth.signupCta}
        </button>

        <p className="mt-5 text-center text-sm text-white/55">
          {t.auth.haveAccount} {" "}
          <Link href="/login" className="text-brand-500 hover:underline">
            {t.auth.login}
          </Link>
        </p>
      </div>
    </section>
  );
}
