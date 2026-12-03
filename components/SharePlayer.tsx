"use client";

import { useLanguage } from "./LanguageProvider";
import { videoUrls, type Video } from "@/lib/store";
import { formatDate, formatTime } from "@/lib/utils";

export default function SharePlayer({ video }: { video: Video }) {
  const { t } = useLanguage();
  const url = videoUrls.get(video.id);

  function copyLink() {
    navigator.clipboard.writeText(window.location.href);
  }

  return (
    <div className="glass overflow-hidden rounded-3xl">
      {url ? (
        <video src={url} controls className="aspect-video w-full bg-black" />
      ) : (
        <div className="grid aspect-video place-items-center bg-gradient-to-br from-brand-500/25 to-sky-500/15 text-white/50">
          {t.share.noVideo}
        </div>
      )}

      <div className="p-5">
        <h1 className="text-xl font-bold">{video.title}</h1>
        <p className="mt-1 text-sm text-white/50">
          {formatDate(video.createdAt)} • {formatTime(video.duration)} • {video.views} {t.library.views}
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={copyLink}
            className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold hover:bg-brand-600"
          >
            {t.share.copyLink}
          </button>
          {url && (
            <a
              href={url}
              download={`${video.title}.webm`}
              className="glass rounded-full px-5 py-2 text-sm font-semibold"
            >
              {t.recorder.download}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
