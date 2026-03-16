export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="note-card">
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <div className="note-actions">
        <button onClick={onEdit} className="edit-btn">Edit</button>
        <button onClick={onDelete} className="delete-btn">Delete</button>
      </div>
      <p className="timestamp">{new Date(note.created_at).toLocaleString()}</p>
    </div>
  );
}