const express = require("express");
const Database = require("better-sqlite3");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = new Database("notes.db");

db.exec(`
CREATE TABLE IF NOT EXISTS notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  content TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
)
`);

app.get("/notes", (req, res) => {
  const search = req.query.search || "";
  const stmt = db.prepare(
    "SELECT * FROM notes WHERE title LIKE ? OR content LIKE ? ORDER BY created_at DESC"
  );
  const notes = stmt.all(`%${search}%`, `%${search}%`);
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const { title, content } = req.body;
  const stmt = db.prepare("INSERT INTO notes (title, content) VALUES (?, ?)");
  const info = stmt.run(title, content);
  const note = db.prepare("SELECT * FROM notes WHERE id = ?").get(info.lastInsertRowid);
  res.json(note);
});

app.put("/notes/:id", (req, res) => {
  const { title, content } = req.body;
  db.prepare("UPDATE notes SET title = ?, content = ? WHERE id = ?").run(title, content, req.params.id);
  const note = db.prepare("SELECT * FROM notes WHERE id = ?").get(req.params.id);
  res.json(note);
});

app.delete("/notes/:id", (req, res) => {
  db.prepare("DELETE FROM notes WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));