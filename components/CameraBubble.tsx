"use client";

import { useEffect, useRef } from "react";

export default function CameraBubble({
  stream,
  enabled
}: {
  stream: MediaStream | null;
  enabled: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  if (!enabled) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 h-40 w-28 overflow-hidden rounded-2xl border border-white/20 bg-black shadow-2xl">
      {stream ? (
        <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full place-items-center text-xs text-white/50">Camera off</div>
      )}
    </div>
  );
}
