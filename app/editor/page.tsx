"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadVideos, updateVideo, type VideoItem } from "@/lib/store";
import EditorTimeline from "@/components/EditorTimeline";
import Sidebar from "@/components/Sidebar";
import { useLanguage } from "@/components/LanguageProvider";

export default function EditorPage() {
  const { t } = useLanguage();
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const loaded = loadVideos();
    setVideos(loaded);
    if (loaded.length > 0) {
      setSelectedId(loaded[0].id);
      setTitle(loaded[0].title);
      setDescription(loaded[0].description);
    }
  }, []);

  const selected = videos.find((video) => video.id === selectedId) || null;

  function save() {
    if (!selectedId) return;
    updateVideo(selectedId, { title, description });
    setVideos(loadVideos());
  }

  return (
    <div className="flex">
      <Sidebar />

      <section className="flex-1 px-6 py-10">
        <h1 className="text-3xl font-bold">{t.editor.pageTitle}</h1>
        <p className="mt-2 text-white/60">{t.editor.pageSubtitle}</p>

        {videos.length === 0 ? (
          <div className="glass mt-8 rounded-3xl p-12 text-center">
            <div className="text-5xl">✂️</div>
            <h2 className="mt-4 text-xl font-bold">{t.library.empty}</h2>
            <Link href="/recorder" className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-3 font-semibold">
              {t.dashboard.newRecording}
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 xl:grid-cols-[300px_1fr]">
            <div className="glass rounded-2xl p-4">
              <h2 className="px-2 text-sm font-bold">{t.library.title}</h2>
              <div className="mt-3 space-y-1">
                {videos.map((video) => (
                  <button
                    key={video.id}
                    onClick={() => {
                      setSelectedId(video.id);
                      setTitle(video.title);
                      setDescription(video.description);
                    }}
                    className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      selectedId === video.id ? "bg-brand-500/20 text-white" : "text-white/60 hover:bg-white/5"
                    }`}
                  >
                    {video.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {selected && <EditorTimeline video={selected} />}

              <div className="glass rounded-3xl p-6">
                <h2 className="text-xl font-bold">{t.editor.details}</h2>

                <label className="mt-5 block text-sm font-semibold">{t.editor.videoTitle}</label>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-brand-500"
                />

                <label className="mt-5 block text-sm font-semibold">{t.editor.description}</label>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-brand-500"
                />

                <button
                  onClick={save}
                  className="mt-5 rounded-full bg-brand-500 px-6 py-3 font-semibold transition hover:bg-brand-600"
                >
                  {t.editor.save}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
