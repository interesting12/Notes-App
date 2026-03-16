import { useEffect, useState } from "react";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const fetchNotes = async (query = "") => {
    const res = await fetch(`http://localhost:5000/notes?search=${query}`);
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleAddNote = async () => {
    if (!newTitle && !newContent) return;
    await fetch("http://localhost:5000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, content: newContent }),
    });
    setNewTitle(""); setNewContent("");
    fetchNotes(search);
  };

  const handleSaveEdit = async () => {
    if (!editTitle && !editContent) return;
    await fetch(`http://localhost:5000/notes/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, content: editContent }),
    });
    setEditingId(null); setEditTitle(""); setEditContent("");
    fetchNotes(search);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/notes/${id}`, { method: "DELETE" });
    fetchNotes(search);
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  return (
    <div className="app-container">
      <h1>My Notes</h1>

      <input
        className="search-bar"
        placeholder="Search..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); fetchNotes(e.target.value); }}
      />

      
      <div className="editor">
        <input
          placeholder="New Note Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <textarea
          placeholder="New Note Content"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
        />
        <button onClick={handleAddNote}>Add Note</button>
      </div>

      <div className="notes-grid">
        {notes.map((note) => (
          <div
            key={note.id}
            className={`note-card ${editingId === note.id ? "expanded" : ""}`}
            onClick={() => editingId !== note.id && startEdit(note)}
          >
            {editingId === note.id ? (
              <div className="note-editor">
                <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} />
                <div className="editor-actions">
                  <button onClick={handleSaveEdit}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <h2>{note.title}</h2>
                <p>{note.content}</p>
                <div className="note-actions">
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(note.id); }}>Delete</button>
                </div>
                <small>{new Date(note.created_at).toLocaleString()}</small>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}