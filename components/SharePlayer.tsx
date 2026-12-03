"use client";

import { useState } from "react";
import type { VideoItem } from "@/lib/store";
import { useLanguage } from "./LanguageProvider";

export default function SharePlayer({ video }: { video: VideoItem }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="aspect-video bg-black">
        {video.url ? (
          <video src={video.url} controls className="h-full w-full" />
        ) : (
          <div className="grid h-full place-items-center text-white/40">{t.share.noVideo}</div>
        )}
      </div>

      <div className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{video.title}</h1>
            <p className="mt-2 text-sm text-white/55">{video.description}</p>
          </div>

          <button
            onClick={copyLink}
            className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold transition hover:bg-brand-600"
          >
            {copied ? t.share.copied : t.share.copyLink}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-3 text-xs text-white/55">
          <span className="glass rounded-full px-3 py-1">👁 {video.views} {t.library.views}</span>
          <span className="glass rounded-full px-3 py-1">📁 {video.folder}</span>
          <span className="glass rounded-full px-3 py-1">🤖 {t.recorder.aiTitle}</span>
        </div>

        <div className="mt-6 rounded-2xl border border-brand-500/30 bg-brand-500/10 p-5">
          <h3 className="font-bold">🤖 {t.recorder.aiTitle}</h3>
          <p className="mt-2 text-sm text-white/70">{video.aiSummary || t.recorder.aiText}</p>
        </div>
      </div>
    </div>
  );
}
