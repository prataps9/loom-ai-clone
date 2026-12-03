"use client";

import { useEffect, useRef, useState } from "react";

export default function CameraBubble({ enabled }: { enabled: boolean }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch {
        setError(true);
      }
    }

    if (enabled) start();

    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [enabled]);

  if (!enabled || error) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 h-36 w-24 overflow-hidden rounded-2xl border-2 border-brand-500 bg-black shadow-2xl">
      <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
    </div>
  );
}
