"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import EditorTimeline from "@/components/EditorTimeline";
import { useLanguage } from "@/components/LanguageProvider";
import { useApp, videoUrls } from "@/lib/store";

export default function EditorPage() {
  const { t } = useLanguage();
  const { videos } = useApp();
  const [selectedId, setSelectedId] = useState("");
  const video = videos.find((item) => item.id === selectedId);
  const url = video ? videoUrls.get(video.id) : null;

  return (
    <AppShell title={t.editor.title}>
      <div className="glass rounded-2xl p-5">
        <label className="text-sm text-white/60">{t.editor.select}</label>
        <select
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          className="mt-2 w-full rounded-xl bg-white/5 px-3 py-2 text-sm outline-none"
        >
          <option value="">{t.editor.choose}</option>
          {videos.map((item) => (
            <option key={item.id} value={item.id} className="bg-[#07070d]">
              {item.title}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
        {url ? (
          <video src={url} controls className="aspect-video w-full" />
        ) : (
          <div className="grid aspect-video place-items-center text-white/40">{t.editor.noVideo}</div>
        )}
      </div>

      {video && (
        <div className="mt-6">
          <EditorTimeline duration={video.duration} />
        </div>
      )}
    </AppShell>
  );
}
