"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import CameraBubble from "@/components/CameraBubble";
import { saveVideo } from "@/lib/store";
import { useLanguage } from "@/components/LanguageProvider";

export default function RecorderPanel() {
  const router = useRouter();
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cameraRef = useRef<HTMLVideoElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [folder, setFolder] = useState("Recordings");
  const [saved, setSaved] = useState(false);

  async function toggleCamera() {
    if (cameraEnabled) {
      cameraStream?.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
      setCameraEnabled(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      setCameraStream(stream);
      setCameraEnabled(true);
    } catch {
      setError(t.recorder.cameraError);
    }
  }

  async function startRecording() {
    try {
      setError(null);
      setVideoUrl(null);
      setSaved(false);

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
        setVideoUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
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

  function download() {
    if (!videoUrl) return;
    const link = document.createElement("a");
    link.href = videoUrl;
    link.download = `${title || "recordai-recording"}.webm`;
    link.click();
  }

  function saveRecording() {
    if (!videoUrl) return;

    const id = saveVideo({
      title: title || t.recorder.untitled,
      description: "",
      duration: 0,
      folder,
      url: videoUrl,
      aiSummary: t.recorder.aiText
    });

    setSaved(true);
    router.push(`/share/${id}`);
  }

  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      cameraStream?.getTracks().forEach((track) => track.stop());
    };
  }, [videoUrl, cameraStream]);

  return (
    <div className="glass rounded-3xl p-6">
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
          {recording ? t.recorder.recording : t.recorder.ready}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <button
          onClick={toggleCamera}
          className={`glass rounded-xl p-4 text-sm transition ${
            cameraEnabled ? "border-brand-500/60 text-white" : "text-white/65"
          }`}
        >
          📷 {cameraEnabled ? t.recorder.cameraOn : t.recorder.camera}
        </button>

        <label className="glass flex items-center gap-3 rounded-xl p-4 text-sm">
          <input type="checkbox" defaultChecked className="accent-brand-500" />
          {t.recorder.microphone}
        </label>

        <label className="glass flex items-center gap-3 rounded-xl p-4 text-sm">
          <input type="checkbox" defaultChecked className="accent-brand-500" />
          {t.recorder.blur}
        </label>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder={t.recorder.titlePlaceholder}
          className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <input
          value={folder}
          onChange={(event) => setFolder(event.target.value)}
          placeholder={t.recorder.folderPlaceholder}
          className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {!recording ? (
          <button
            onClick={startRecording}
            className="glow rounded-full bg-brand-500 px-6 py-3 font-semibold transition hover:bg-brand-600"
          >
            {t.recorder.start}
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="rounded-full bg-red-500 px-6 py-3 font-semibold transition hover:bg-red-600"
          >
            {t.recorder.stop}
          </button>
        )}

        <button
          onClick={download}
          disabled={!videoUrl}
          className="glass rounded-full px-6 py-3 font-semibold disabled:opacity-40"
        >
          ⬇️ {t.recorder.download}
        </button>

        <button
          onClick={saveRecording}
          disabled={!videoUrl}
          className="rounded-full bg-brand-500 px-6 py-3 font-semibold transition hover:bg-brand-600 disabled:opacity-40"
        >
          💾 {t.recorder.save}
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
      {saved && <p className="mt-4 text-sm text-green-400">{t.recorder.saved}</p>}

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
        {videoUrl ? (
          <video ref={videoRef} src={videoUrl} controls className="aspect-video w-full" />
        ) : (
          <div className="grid aspect-video place-items-center text-white/40">{t.recorder.preview}</div>
        )}
      </div>

      <CameraBubble stream={cameraStream} enabled={cameraEnabled} />

      <p className="mt-5 text-xs text-white/45">{t.recorder.consent}</p>
    </div>
  );
}
