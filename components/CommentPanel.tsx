"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { useApp } from "@/lib/store";

export default function CommentPanel({ videoId }: { videoId: string }) {
  const { t } = useLanguage();
  const { comments, addComment } = useApp();
  const [text, setText] = useState("");

  const videoComments = comments.filter((comment) => comment.videoId === videoId);

  return (
    <div className="glass rounded-2xl p-5">
      <h3 className="font-bold">{t.share.comments}</h3>

      <div className="mt-4 flex gap-2">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={t.share.commentPlaceholder}
          className="w-full rounded-xl bg-white/5 px-3 py-2 text-sm outline-none"
        />
        <button
          onClick={() => {
            addComment(videoId, text);
            setText("");
          }}
          className="rounded-xl bg-brand-500 px-4 text-sm font-semibold"
        >
          {t.share.send}
        </button>
      </div>

      <div className="mt-5 space-y-4">
        {videoComments.length === 0 && (
          <p className="text-sm text-white/45">{t.share.noComments}</p>
        )}
        {videoComments.map((comment) => (
          <div key={comment.id} className="rounded-xl bg-white/5 p-3">
            <p className="text-sm font-semibold">{comment.author}</p>
            <p className="mt-1 text-sm text-white/70">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
