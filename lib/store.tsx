"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { uid } from "./utils";

export type Video = {
  id: string;
  title: string;
  duration: number;
  createdAt: string;
  folder: string;
  views: number;
};

export type Comment = {
  id: string;
  videoId: string;
  author: string;
  text: string;
  createdAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
};

export const videoUrls = new Map<string, string>();

const AppContext = createContext<ReturnType<typeof useAppValue> | null>(null);

function useAppValue() {
  const [user, setUser] = useState<User | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [folders, setFolders] = useState<string[]>(["All videos", "My recordings", "Team"]);
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("recordai-user");
    const savedVideos = localStorage.getItem("recordai-videos");
    const savedFolders = localStorage.getItem("recordai-folders");
    const savedComments = localStorage.getItem("recordai-comments");

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedVideos) setVideos(JSON.parse(savedVideos));
    if (savedFolders) setFolders(JSON.parse(savedFolders));
    if (savedComments) setComments(JSON.parse(savedComments));
  }, []);

  function persist(key: string, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function login(email: string, name?: string) {
    const nextUser: User = { id: uid(), name: name || email.split("@")[0], email };
    setUser(nextUser);
    persist("recordai-user", nextUser);
    return nextUser;
  }

  function signup(name: string, email: string) {
    return login(email, name);
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("recordai-user");
  }

  function addVideo(input: Omit<Video, "id" | "createdAt" | "views">) {
    const video: Video = {
      ...input,
      id: uid(),
      createdAt: new Date().toISOString(),
      views: 0
    };
    const next = [video, ...videos];
    setVideos(next);
    persist("recordai-videos", next);
    return video;
  }

  function deleteVideo(id: string) {
    const next = videos.filter((video) => video.id !== id);
    setVideos(next);
    persist("recordai-videos", next);
    videoUrls.delete(id);
  }

  function addFolder(name: string) {
    if (!name || folders.includes(name)) return;
    const next = [...folders, name];
    setFolders(next);
    persist("recordai-folders", next);
  }

  function addComment(videoId: string, text: string) {
    if (!text.trim()) return;
    const comment: Comment = {
      id: uid(),
      videoId,
      author: user?.name || "Guest",
      text,
      createdAt: new Date().toISOString()
    };
    const next = [comment, ...comments];
    setComments(next);
    persist("recordai-comments", next);
  }

  return {
    user,
    videos,
    folders,
    comments,
    login,
    signup,
    logout,
    addVideo,
    deleteVideo,
    addFolder,
    addComment
  };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const value = useAppValue();
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
