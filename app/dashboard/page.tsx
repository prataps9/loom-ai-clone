"use client";

import AppShell from "@/components/AppShell";
import VideoGrid from "@/components/VideoGrid";
import { useLanguage } from "@/components/LanguageProvider";
import { useApp } from "@/lib/store";

export default function DashboardPage() {
  const { t } = useLanguage();
  const { videos } = useApp();

  const totalDuration = videos.reduce((total, video) => total + video.duration, 0);
  const totalViews = videos.reduce((total, video) => total + video.views, 0);

  const stats = [
    { label: t.dashboard.videos, value: videos.length },
    { label: t.dashboard.views, value: totalViews },
    { label: t.dashboard.minutes, value: Math.round(totalDuration / 60) }
  ];

  return (
    <AppShell title={t.dashboard.title}>
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="glass rounded-2xl p-6">
            <p className="text-sm text-white/50">{stat.label}</p>
            <p className="mt-2 text-3xl font-black">{stat.value}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-lg font-bold">{t.dashboard.recent}</h2>
      <VideoGrid videos={videos.slice(0, 6)} />
    </AppShell>
  );
}
