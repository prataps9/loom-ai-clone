"use client";

import Link from "next/link";
import type { VideoItem } from "@/lib/store";
import { formatDuration, formatDate } from "@/lib/store";
import { useLanguage } from "./LanguageProvider";

export default function VideoCard({ video }: { video: VideoItem }) {
  const { t } = useLanguage();

  return (
    <Link
      href={`/share/${video.id}`}
      className="glass group overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:bg-white/10"
    >
      <div className="relative aspect-video bg-gradient-to-br from-brand-500/30 to-sky-500/20">
        {video.thumbnail ? (
          <img src={video.thumbnail} alt={video.title} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-4xl">🎥</div>
        )}
        <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-1 text-xs">
          {formatDuration(video.duration)}
        </span>
      </div>

      <div className="p-4">
        <h3 className="line-clamp-1 font-semibold">{video.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/55">{video.description || t.library.noDescription}</p>
        <div className="mt-3 flex items-center justify-between text-xs text-white/45">
          <span>{formatDate(video.createdAt)}</span>
          <span>{video.views} {t.library.views}</span>
        </div>
      </div>
    </Link>
  );
}
