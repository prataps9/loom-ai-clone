"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { useApp, videoUrls } from "@/lib/store";
import CameraBubble from "./CameraBubble";

export default function RecorderPanel() {
  const { t } = useLanguage();
  const router = useRouter();
  const { addVideo } = useApp();

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [camera, setCamera] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiReady, setAiReady] = useState(false);

  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);

  async function startRecording() {
    try {
      setError(null);
      setVideoUrl(null);
      setAiReady(false);
      setSeconds(0);

      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });

      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const video = addVideo({
          title: t.recorder.defaultTitle,
          duration: seconds,
          folder: "My recordings"
        });

        videoUrls.set(video.id, url);
        setVideoUrl(url);
        setAiReady(true);
        stream.getTracks().forEach((track) => track.stop());
        router.push(`/share/${video.id}`);
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecording(true);
    } catch {
      setError(t.recorder.permissionError);
    }
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  }

  return (
    <div className="glass rounded-3xl p-6">
      <CameraBubble enabled={camera && recording} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">{t.recorder.title}</h2>
          <p className="mt-1 text-sm text-white/60">{t.recorder.subtitle}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            recording ? "bg-red-500/20 text-red-300" : "bg-white/10 text-white/60"
          }`}
        >
          {recording ? `${t.recorder.recording} • ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : t.recorder.ready}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <label className="glass flex items-center gap-3 rounded-xl p-4 text-sm">
          <input
            type="checkbox"
            checked={camera}
            onChange={(event) => setCamera(event.target.checked)}
            className="accent-brand-500"
          />
          {t.recorder.cameraBubble}
        </label>
        <label className="glass flex items-center gap-3 rounded-xl p-4 text-sm">
          <input type="checkbox" defaultChecked className="accent-brand-500" />
          {t.recorder.microphone}
        </label>
        <label className="glass flex items-center gap-3 rounded-xl p-4 text-sm">
          <input type="checkbox" defaultChecked className="accent-brand-500" />
          {t.recorder.blur}
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {!recording ? (
          <button
            onClick={startRecording}
            className="rounded-full bg-brand-500 px-6 py-3 font-semibold hover:bg-brand-600"
          >
            {t.recorder.start}
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="rounded-full bg-red-500 px-6 py-3 font-semibold hover:bg-red-600"
          >
            {t.recorder.stop}
          </button>
        )}
      </div>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
        {videoUrl ? (
          <video src={videoUrl} controls className="aspect-video w-full" />
        ) : (
          <div className="grid aspect-video place-items-center text-white/40">{t.recorder.preview}</div>
        )}
      </div>

      {aiReady && (
        <div className="mt-6 rounded-2xl border border-brand-500/30 bg-brand-500/10 p-5">
          <h3 className="font-bold">🤖 {t.recorder.aiTitle}</h3>
          <p className="mt-2 text-sm text-white/70">{t.recorder.aiText}</p>
        </div>
      )}

      <p className="mt-5 text-xs text-white/45">{t.recorder.consent}</p>
    </div>
  );
}
