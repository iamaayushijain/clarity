import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Save, Trash2, FileText } from "lucide-react";
import { useNotes } from "@/hooks/use-notes";
import { useToast } from "@/hooks/use-toast";

interface NotesPanelProps {
  query: string;
}

export function NotesPanel({ query }: NotesPanelProps) {
  const { currentNote, saveNote, deleteNote } = useNotes(query);
  const [noteContent, setNoteContent] = useState(currentNote);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setNoteContent(currentNote);
    setHasUnsavedChanges(false);
  }, [currentNote, query]);

  const handleContentChange = (value: string) => {
    setNoteContent(value);
    setHasUnsavedChanges(value !== currentNote);
  };

  const handleSave = () => {
    saveNote(noteContent);
    setHasUnsavedChanges(false);
    toast({
      title: "Note saved",
      description: "Your notes have been saved successfully.",
    });
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      deleteNote();
      setNoteContent("");
      setHasUnsavedChanges(false);
      toast({
        title: "Note deleted",
        description: "Your note has been deleted.",
      });
    }
  };

  return (
    <Card className="p-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold text-foreground flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Research Notes
          </h3>
          {hasUnsavedChanges && (
            <span className="text-xs text-orange-600 dark:text-orange-400">
              Unsaved changes
            </span>
          )}
        </div>

        <Textarea
          value={noteContent}
          onChange={(e) => handleContentChange(e.target.value)}
          placeholder="Write your research notes here... These notes are saved per query and will be available when you return to this topic."
          className="min-h-[300px] resize-y"
        />

        <div className="flex gap-2">
          <Button
            onClick={handleSave}
            disabled={!hasUnsavedChanges}
            className="flex-1"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Notes
          </Button>
          {currentNote && (
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          Notes are automatically associated with your current research query: "
          {query}"
        </p>
      </div>
    </Card>
  );
}
