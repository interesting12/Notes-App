import { useState, useEffect } from "react";

export default function NoteEditor({ note, onSave }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [note]);

  const handleSubmit = () => {
    if (title.trim() || content.trim()) {
      onSave(title, content, note?.id);
      setTitle("");
      setContent("");
    }
  };

  return (
    <div className="note-editor">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button onClick={handleSubmit}>{note ? "Update Note" : "Add Note"}</button>
    </div>
  );
}