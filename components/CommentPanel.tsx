"use client";

import { useState } from "react";
import type { VideoItem } from "@/lib/store";
import { useLanguage } from "./LanguageProvider";

export default function CommentPanel({ video }: { video: VideoItem }) {
  const { t } = useLanguage();
  const [comments, setComments] = useState(video.comments);
  const [text, setText] = useState("");

  function addComment() {
    if (!text.trim()) return;

    const comment = {
      id: crypto.randomUUID(),
      author: "You",
      text: text.trim(),
      createdAt: new Date().toISOString()
    };

    setComments([comment, ...comments]);
    setText("");
  }

  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="font-bold">{t.share.comments}</h3>

      <div className="mt-4 flex gap-3">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={t.share.commentPlaceholder}
          className="flex-1 rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <button
          onClick={addComment}
          className="rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold transition hover:bg-brand-600"
        >
          {t.share.post}
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-white/45">{t.share.noComments}</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500 text-xs font-bold">
                  {comment.author.slice(0, 1).toUpperCase()}
                </span>
                <span className="text-sm font-semibold">{comment.author}</span>
              </div>
              <p className="mt-2 text-sm text-white/70">{comment.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
