"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { formatTime } from "@/lib/utils";

export default function EditorTimeline({ duration }: { duration: number }) {
  const { t } = useLanguage();
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(duration || 60);
  const [text, setText] = useState("");

  return (
    <div className="glass rounded-2xl p-5">
      <h3 className="font-bold">{t.editor.timeline}</h3>

      <div className="mt-4 flex h-16 items-end gap-1 overflow-hidden rounded-xl bg-white/5 p-3">
        {Array.from({ length: 60 }).map((_, index) => (
          <div
            key={index}
            className="w-full rounded-sm bg-brand-500/60"
            style={{ height: `${20 + ((index * 37) % 70)}%` }}
          />
        ))}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="text-sm">
          {t.editor.start}: {formatTime(start)}
          <input
            type="range"
            min={0}
            max={duration || 60}
            value={start}
            onChange={(event) => setStart(Number(event.target.value))}
            className="mt-2 w-full accent-brand-500"
          />
        </label>

        <label className="text-sm">
          {t.editor.end}: {formatTime(end)}
          <input
            type="range"
            min={0}
            max={duration || 60}
            value={end}
            onChange={(event) => setEnd(Number(event.target.value))}
            className="mt-2 w-full accent-brand-500"
          />
        </label>
      </div>

      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={t.editor.textPlaceholder}
        className="mt-5 w-full rounded-xl bg-white/5 px-3 py-2 text-sm outline-none"
      />

      <button className="mt-4 rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold hover:bg-brand-600">
        {t.editor.apply}
      </button>
    </div>
  );
}
