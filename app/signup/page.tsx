"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { useApp } from "@/lib/store";

export default function SignupPage() {
  const { t } = useLanguage();
  const { signup } = useApp();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name || !email || !password) return;
    signup(name, email);
    router.push("/dashboard");
  }

  return (
    <section className="mx-auto grid min-h-[80vh] max-w-md place-items-center px-6">
      <form onSubmit={submit} className="glass w-full rounded-3xl p-8">
        <h1 className="text-2xl font-bold">{t.auth.signupTitle}</h1>
        <p className="mt-2 text-sm text-white/55">{t.auth.signupSubtitle}</p>

        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t.auth.name}
          className="mt-6 w-full rounded-xl bg-white/5 px-4 py-3 text-sm outline-none"
        />
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t.auth.email}
          className="mt-3 w-full rounded-xl bg-white/5 px-4 py-3 text-sm outline-none"
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder={t.auth.password}
          className="mt-3 w-full rounded-xl bg-white/5 px-4 py-3 text-sm outline-none"
        />

        <button className="mt-5 w-full rounded-xl bg-brand-500 py-3 font-semibold hover:bg-brand-600">
          {t.auth.signup}
        </button>

        <p className="mt-5 text-center text-sm text-white/55">
          {t.auth.haveAccount}{" "}
          <Link href="/login" className="text-brand-500 hover:underline">{t.auth.login}</Link>
        </p>
      </form>
    </section>
  );
}
