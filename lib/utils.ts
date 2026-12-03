export function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat().format(value);
}

export function truncate(text: string, length = 80): string {
  return text.length > length ? `${text.slice(0, length)}...` : text;
}
