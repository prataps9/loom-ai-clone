"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import VideoGrid from "@/components/VideoGrid";
import SearchBar from "@/components/SearchBar";
import FolderList from "@/components/FolderList";
import { useLanguage } from "@/components/LanguageProvider";
import { useApp } from "@/lib/store";

export default function LibraryPage() {
  const { t } = useLanguage();
  const { videos } = useApp();
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState("All videos");

  const filtered = videos.filter((video) => {
    const matchesQuery = video.title.toLowerCase().includes(query.toLowerCase());
    const matchesFolder = folder === "All videos" || video.folder === folder;
    return matchesQuery && matchesFolder;
  });

  return (
    <AppShell title={t.library.title}>
      <div className="space-y-5">
        <SearchBar value={query} onChange={setQuery} placeholder={t.library.search} />
        <FolderList active={folder} onSelect={setFolder} />
        <VideoGrid videos={filtered} />
      </div>
    </AppShell>
  );
}
