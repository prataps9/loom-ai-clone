"use client";

import type { VideoItem } from "@/lib/store";
import VideoCard from "./VideoCard";
import { useLanguage } from "./LanguageProvider";

export default function VideoGrid({ videos }: { videos: VideoItem[] }) {
  const { t } = useLanguage();

  if (videos.length === 0) {
    return (
      <div className="glass rounded-3xl p-12 text-center">
        <div className="text-5xl">🎬</div>
        <h3 className="mt-4 text-lg font-bold">{t.library.empty}</h3>
        <p className="mt-2 text-sm text-white/55">{t.library.emptyText}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
