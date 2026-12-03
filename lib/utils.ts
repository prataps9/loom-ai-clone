export function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString();
}
