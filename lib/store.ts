export type VideoComment = {
  id: string;
  author: string;
  text: string;
  createdAt: string;
};

export type VideoItem = {
  id: string;
  title: string;
  description: string;
  duration: number;
  createdAt: string;
  folder: string;
  views: number;
  url?: string;
  thumbnail?: string;
  aiSummary?: string;
  comments: VideoComment[];
};

export type User = {
  name: string;
  email: string;
};

const videosKey = "recordai-videos";
const userKey = "recordai-user";

export function loadVideos(): VideoItem[] {
  if (typeof window === "undefined") return [];

  const raw = localStorage.getItem(videosKey);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as VideoItem[];
  } catch {
    return [];
  }
}

function persistVideos(videos: VideoItem[]) {
  localStorage.setItem(videosKey, JSON.stringify(videos));
}

export function saveVideo(input: Partial<VideoItem>): string {
  const videos = loadVideos();
  const id = crypto.randomUUID();

  const video: VideoItem = {
    id,
    title: input.title || "Untitled recording",
    description: input.description || "",
    duration: input.duration || 0,
    createdAt: new Date().toISOString(),
    folder: input.folder || "Recordings",
    views: 0,
    url: input.url,
    thumbnail: input.thumbnail,
    aiSummary: input.aiSummary,
    comments: []
  };

  persistVideos([video, ...videos]);
  return id;
}

export function getVideo(id: string): VideoItem | null {
  return loadVideos().find((video) => video.id === id) || null;
}

export function updateVideo(id: string, patch: Partial<VideoItem>) {
  const videos = loadVideos().map((video) =>
    video.id === id ? { ...video, ...patch } : video
  );
  persistVideos(videos);
}

export function deleteVideo(id: string) {
  persistVideos(loadVideos().filter((video) => video.id !== id));
}

export function incrementViews(id: string) {
  const videos = loadVideos().map((video) =>
    video.id === id ? { ...video, views: video.views + 1 } : video
  );
  persistVideos(videos);
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(userKey);
  return raw ? JSON.parse(raw) : null;
}

export function setUser(user: User) {
  localStorage.setItem(userKey, JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem(userKey);
}

export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  const remaining = total % 60;
  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString();
}
