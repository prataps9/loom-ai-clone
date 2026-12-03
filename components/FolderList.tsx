"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { useApp } from "@/lib/store";

export default function FolderList({
  active,
  onSelect
}: {
  active: string;
  onSelect: (folder: string) => void;
}) {
  const { t } = useLanguage();
  const { folders, addFolder } = useApp();
  const [newFolder, setNewFolder] = useState("");

  return (
    <div className="glass rounded-2xl p-4">
      <h3 className="text-sm font-semibold">{t.library.folders}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {folders.map((folder) => (
          <button
            key={folder}
            onClick={() => onSelect(folder)}
            className={`rounded-full px-3 py-1.5 text-xs transition ${
              active === folder ? "bg-brand-500" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {folder}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={newFolder}
          onChange={(event) => setNewFolder(event.target.value)}
          placeholder={t.library.newFolder}
          className="w-full rounded-xl bg-white/5 px-3 py-2 text-sm outline-none"
        />
        <button
          onClick={() => {
            addFolder(newFolder);
            setNewFolder("");
          }}
          className="rounded-xl bg-brand-500 px-3 text-sm font-semibold"
        >
          +
        </button>
      </div>
    </div>
  );
}
