"use client";

import { useLanguage } from "./LanguageProvider";

export default function FolderList({
  folders,
  active,
  onSelect
}: {
  folders: string[];
  active: string;
  onSelect: (folder: string) => void;
}) {
  const { t } = useLanguage();

  return (
    <div className="glass rounded-2xl p-4">
      <h3 className="px-2 text-sm font-bold">{t.library.folders}</h3>
      <div className="mt-3 space-y-1">
        <button
          onClick={() => onSelect("All")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
            active === "All" ? "bg-brand-500/20 text-white" : "text-white/60 hover:bg-white/5"
          }`}
        >
          📚 {t.library.all}
        </button>

        {folders.map((folder) => (
          <button
            key={folder}
            onClick={() => onSelect(folder)}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
              active === folder ? "bg-brand-500/20 text-white" : "text-white/60 hover:bg-white/5"
            }`}
          >
            📁 {folder}
          </button>
        ))}
      </div>
    </div>
  );
}
