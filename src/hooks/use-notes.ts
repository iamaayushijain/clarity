import { useState, useEffect } from "react";

interface Note {
  id: string;
  query: string;
  content: string;
  timestamp: number;
  lastModified: number;
}

const NOTES_KEY = "credible-compass-notes";

export function useNotes(query: string) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<string>("");

  useEffect(() => {
    const stored = localStorage.getItem(NOTES_KEY);
    if (stored) {
      try {
        const allNotes = JSON.parse(stored);
        setNotes(allNotes);
        
        // Find note for current query
        const existing = allNotes.find((n: Note) => n.query === query);
        if (existing) {
          setCurrentNote(existing.content);
        } else {
          setCurrentNote("");
        }
      } catch (error) {
        console.error("Failed to parse notes:", error);
      }
    }
  }, [query]);

  const saveNote = (content: string) => {
    const existingIndex = notes.findIndex((n) => n.query === query);
    let updatedNotes: Note[];

    if (existingIndex >= 0) {
      // Update existing note
      updatedNotes = [...notes];
      updatedNotes[existingIndex] = {
        ...updatedNotes[existingIndex],
        content,
        lastModified: Date.now(),
      };
    } else {
      // Create new note
      const newNote: Note = {
        id: `note-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        query,
        content,
        timestamp: Date.now(),
        lastModified: Date.now(),
      };
      updatedNotes = [...notes, newNote];
    }

    setNotes(updatedNotes);
    setCurrentNote(content);
    localStorage.setItem(NOTES_KEY, JSON.stringify(updatedNotes));
  };

  const deleteNote = () => {
    const updatedNotes = notes.filter((n) => n.query !== query);
    setNotes(updatedNotes);
    setCurrentNote("");
    localStorage.setItem(NOTES_KEY, JSON.stringify(updatedNotes));
  };

  return {
    currentNote,
    saveNote,
    deleteNote,
    allNotes: notes,
  };
}
