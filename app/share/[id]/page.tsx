"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getVideo, incrementViews, type VideoItem } from "@/lib/store";
import SharePlayer from "@/components/SharePlayer";
import CommentPanel from "@/components/CommentPanel";
import Sidebar from "@/components/Sidebar";
import { useLanguage } from "@/components/LanguageProvider";

export default function SharePage() {
  const params = useParams();
  const id = String(params.id || "");
  const { t } = useLanguage();
  const [video, setVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    const found = getVideo(id);
    if (found) {
      incrementViews(id);
      setVideo({ ...found, views: found.views + 1 });
    }
  }, [id]);

  if (!video) {
    return (
      <div className="flex">
        <Sidebar />
        <section className="flex-1 px-6 py-16 text-center">
          <div className="text-6xl">🔍</div>
          <h1 className="mt-4 text-2xl font-bold">{t.share.notFound}</h1>
          <p className="mt-2 text-white/55">{t.share.notFoundText}</p>
          <Link href="/library" className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-3 font-semibold">
            {t.library.title}
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar />

      <section className="flex-1 px-6 py-10">
        <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
          <SharePlayer video={video} />
          <CommentPanel video={video} />
        </div>
      </section>
    </div>
  );
}
