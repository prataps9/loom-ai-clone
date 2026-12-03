"use client";

export default function SearchBar({
  value,
  onChange,
  placeholder
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="glass flex items-center gap-3 rounded-full px-4 py-2.5">
      <span>🔍</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none placeholder:text-white/40"
      />
    </div>
  );
}
