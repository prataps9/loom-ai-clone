"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadVideos, type VideoItem } from "@/lib/store";
import VideoGrid from "@/components/VideoGrid";
import Sidebar from "@/components/Sidebar";
import { useLanguage } from "@/components/LanguageProvider";

export default function DashboardPage() {
  const { t } = useLanguage();
  const [videos, setVideos] = useState<VideoItem[]>([]);

  useEffect(() => {
    setVideos(loadVideos());
  }, []);

  const totalDuration = videos.reduce((total, video) => total + video.duration, 0);
  const totalViews = videos.reduce((total, video) => total + video.views, 0);

  const stats = [
    { label: t.dashboard.recordings, value: videos.length, icon: "🎥" },
    { label: t.dashboard.views, value: totalViews, icon: "👁" },
    { label: t.dashboard.minutes, value: Math.round(totalDuration / 60), icon: "⏱" },
    { label: t.dashboard.folders, value: new Set(videos.map((video) => video.folder)).size, icon: "📁" }
  ];

  return (
    <div className="flex">
      <Sidebar />

      <section className="flex-1 px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">{t.dashboard.title}</h1>
            <p className="mt-2 text-white/60">{t.dashboard.subtitle}</p>
          </div>

          <Link
            href="/recorder"
            className="glow rounded-full bg-brand-500 px-6 py-3 font-semibold transition hover:bg-brand-600"
          >
            🎥 {t.dashboard.newRecording}
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-5">
              <div className="text-2xl">{stat.icon}</div>
              <p className="mt-3 text-3xl font-black">{stat.value}</p>
              <p className="mt-1 text-sm text-white/55">{stat.label}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-bold">{t.dashboard.recent}</h2>
        <div className="mt-5">
          <VideoGrid videos={videos.slice(0, 6)} />
        </div>
      </section>
    </div>
  );
}
