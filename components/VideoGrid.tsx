"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { type Video } from "@/lib/store";
import VideoCard from "./VideoCard";

export default function VideoGrid({ videos }: { videos: Video[] }) {
  const { t } = useLanguage();

  if (!videos.length) {
    return (
      <div className="glass grid place-items-center rounded-2xl p-16 text-center">
        <p className="text-4xl">🎬</p>
        <p className="mt-4 font-semibold">{t.library.empty}</p>
        <Link href="/recorder" className="mt-4 rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold">
          {t.nav.newRecording}
        </Link>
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
