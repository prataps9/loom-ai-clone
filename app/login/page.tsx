"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { useApp } from "@/lib/store";

export default function LoginPage() {
  const { t } = useLanguage();
  const { login } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!email || !password) return;
    login(email);
    router.push("/dashboard");
  }

  return (
    <section className="mx-auto grid min-h-[80vh] max-w-md place-items-center px-6">
      <form onSubmit={submit} className="glass w-full rounded-3xl p-8">
        <h1 className="text-2xl font-bold">{t.auth.loginTitle}</h1>
        <p className="mt-2 text-sm text-white/55">{t.auth.loginSubtitle}</p>

        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t.auth.email}
          className="mt-6 w-full rounded-xl bg-white/5 px-4 py-3 text-sm outline-none"
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder={t.auth.password}
          className="mt-3 w-full rounded-xl bg-white/5 px-4 py-3 text-sm outline-none"
        />

        <button className="mt-5 w-full rounded-xl bg-brand-500 py-3 font-semibold hover:bg-brand-600">
          {t.auth.login}
        </button>

        <p className="mt-5 text-center text-sm text-white/55">
          {t.auth.noAccount}{" "}
          <Link href="/signup" className="text-brand-500 hover:underline">{t.auth.signup}</Link>
        </p>
      </form>
    </section>
  );
}
