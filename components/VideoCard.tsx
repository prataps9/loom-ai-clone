"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { useApp, type Video } from "@/lib/store";
import { formatDate, formatTime } from "@/lib/utils";

export default function VideoCard({ video }: { video: Video }) {
  const { t } = useLanguage();
  const { deleteVideo } = useApp();

  return (
    <div className="glass group overflow-hidden rounded-2xl">
      <Link href={`/share/${video.id}`} className="block">
        <div className="relative aspect-video bg-gradient-to-br from-brand-500/30 to-sky-500/20">
          <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-2 py-1 text-xs">
            {formatTime(video.duration)}
          </span>
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/share/${video.id}`} className="line-clamp-1 font-semibold hover:text-brand-500">
          {video.title}
        </Link>
        <p className="mt-1 text-xs text-white/45">
          {formatDate(video.createdAt)} • {video.folder} • {video.views} {t.library.views}
        </p>

        <div className="mt-3 flex gap-2">
          <Link
            href={`/editor?id=${video.id}`}
            className="rounded-lg bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20"
          >
            {t.library.edit}
          </Link>
          <button
            onClick={() => deleteVideo(video.id)}
            className="rounded-lg bg-red-500/15 px-3 py-1.5 text-xs text-red-300 hover:bg-red-500/25"
          >
            {t.library.delete}
          </button>
        </div>
      </div>
    </div>
  );
}
