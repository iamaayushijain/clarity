import { useState, useEffect } from "react";
import type { BookmarkItem } from "@/types/research";

const BOOKMARKS_KEY = "credible-compass-bookmarks";

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(BOOKMARKS_KEY);
    if (stored) {
      try {
        setBookmarks(JSON.parse(stored));
      } catch (error) {
        console.error("Failed to parse bookmarks:", error);
      }
    }
  }, []);

  const addBookmark = (item: Omit<BookmarkItem, "id" | "timestamp">) => {
    const newBookmark: BookmarkItem = {
      ...item,
      id: `bookmark-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
    };
    
    const updated = [...bookmarks, newBookmark];
    setBookmarks(updated);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
    return newBookmark;
  };

  const removeBookmark = (id: string) => {
    const updated = bookmarks.filter((b) => b.id !== id);
    setBookmarks(updated);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  };

  const isBookmarked = (title: string) => {
    return bookmarks.some((b) => b.title === title);
  };

  const clearBookmarks = () => {
    setBookmarks([]);
    localStorage.removeItem(BOOKMARKS_KEY);
  };

  return {
    bookmarks,
    addBookmark,
    removeBookmark,
    isBookmarked,
    clearBookmarks,
  };
}
