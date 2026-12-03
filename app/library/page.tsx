"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { loadVideos, type VideoItem } from "@/lib/store";
import VideoGrid from "@/components/VideoGrid";
import SearchBar from "@/components/SearchBar";
import FolderList from "@/components/FolderList";
import Sidebar from "@/components/Sidebar";
import { useLanguage } from "@/components/LanguageProvider";

export default function LibraryPage() {
  const { t } = useLanguage();
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState("All");

  useEffect(() => {
    setVideos(loadVideos());
  }, []);

  const folders = useMemo(
    () => Array.from(new Set(videos.map((video) => video.folder))),
    [videos]
  );

  const filtered = videos.filter((video) => {
    const matchesFolder = folder === "All" || video.folder === folder;
    const matchesQuery =
      video.title.toLowerCase().includes(query.toLowerCase()) ||
      video.description.toLowerCase().includes(query.toLowerCase());
    return matchesFolder && matchesQuery;
  });

  return (
    <div className="flex">
      <Sidebar />

      <section className="flex-1 px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">{t.library.title}</h1>
            <p className="mt-2 text-white/60">{t.library.subtitle}</p>
          </div>

          <Link
            href="/recorder"
            className="rounded-full bg-brand-500 px-6 py-3 font-semibold transition hover:bg-brand-600"
          >
            🎥 {t.dashboard.newRecording}
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[260px_1fr]">
          <FolderList folders={folders} active={folder} onSelect={setFolder} />

          <div>
            <SearchBar value={query} onChange={setQuery} />
            <div className="mt-6">
              <VideoGrid videos={filtered} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
