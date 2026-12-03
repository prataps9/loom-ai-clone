"use client";

import { useState } from "react";
import type { VideoItem } from "@/lib/store";
import { formatDuration } from "@/lib/store";
import { useLanguage } from "./LanguageProvider";

export default function EditorTimeline({ video }: { video: VideoItem }) {
  const { t } = useLanguage();
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(video.duration);

  return (
    <div className="glass rounded-3xl p-6">
      <h2 className="text-xl font-bold">{t.editor.title}</h2>
      <p className="mt-1 text-sm text-white/55">{t.editor.subtitle}</p>

      <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-5">
        <div className="relative h-16 overflow-hidden rounded-xl bg-white/5">
          <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-brand-500/25 to-sky-500/20" />
          <div
            className="absolute inset-y-0 bg-brand-500/40"
            style={{ left: `${(start / Math.max(video.duration, 1)) * 100}%`, width: `${((end - start) / Math.max(video.duration, 1)) * 100}%` }}
          />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm">
            {t.editor.start}: {formatDuration(start)}
            <input
              type="range"
              min={0}
              max={video.duration}
              value={start}
              onChange={(event) => setStart(Number(event.target.value))}
              className="mt-2 w-full accent-brand-500"
            />
          </label>

          <label className="text-sm">
            {t.editor.end}: {formatDuration(end)}
            <input
              type="range"
              min={0}
              max={video.duration}
              value={end}
              onChange={(event) => setEnd(Number(event.target.value))}
              className="mt-2 w-full accent-brand-500"
            />
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold">✂️ {t.editor.trim}</button>
        <button className="glass rounded-full px-5 py-2.5 text-sm font-semibold">🤖 {t.editor.autoEdit}</button>
        <button className="glass rounded-full px-5 py-2.5 text-sm font-semibold">💬 {t.editor.captions}</button>
      </div>
    </div>
  );
}
