"use client";

import { useParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import SharePlayer from "@/components/SharePlayer";
import CommentPanel from "@/components/CommentPanel";
import { useLanguage } from "@/components/LanguageProvider";
import { useApp } from "@/lib/store";

export default function SharePage() {
  const params = useParams();
  const { t } = useLanguage();
  const { videos } = useApp();
  const video = videos.find((item) => item.id === params.id);

  if (!video) {
    return (
      <AppShell title={t.share.title}>
        <div className="glass rounded-2xl p-10 text-center text-white/60">{t.share.notFound}</div>
      </AppShell>
    );
  }

  return (
    <AppShell title={t.share.title}>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <SharePlayer video={video} />
        <CommentPanel videoId={video.id} />
      </div>
    </AppShell>
  );
}
