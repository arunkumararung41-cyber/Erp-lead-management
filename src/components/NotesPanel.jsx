import { useState } from 'react';
import { formatDateTime } from '../utils/validators';

export default function NotesPanel({ notes, onAdd, onUpdate, onDelete, busy }) {
  const [draft, setDraft] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  function submitNew(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    onAdd(draft.trim());
    setDraft('');
  }

  function startEdit(note) {
    setEditingId(note.id);
    setEditText(note.text);
  }

  function saveEdit(noteId) {
    if (!editText.trim()) return;
    onUpdate(noteId, editText.trim());
    setEditingId(null);
  }

  return (
    <div className="notes-panel">
      <form className="notes-add-form" onSubmit={submitNew}>
        <textarea
          placeholder="Add a note about this lead…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={2}
        />
        <button type="submit" className="btn btn-primary" disabled={busy || !draft.trim()}>
          Add Note
        </button>
      </form>

      {notes.length === 0 ? (
        <p className="notes-empty">No notes yet. Add the first one above.</p>
      ) : (
        <ul className="notes-list">
          {notes.map((note) => (
            <li key={note.id} className="note-item">
              {editingId === note.id ? (
                <div className="note-edit">
                  <textarea value={editText} onChange={(e) => setEditText(e.target.value)} rows={2} />
                  <div className="note-edit__actions">
                    <button className="btn btn-primary btn-sm" onClick={() => saveEdit(note.id)}>
                      Save
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="note-text">{note.text}</p>
                  <div className="note-meta">
                    <span>{note.createdBy}</span>
                    <span>·</span>
                    <span>{formatDateTime(note.createdDate)}</span>
                    <span className="note-meta__actions">
                      <button className="link-btn" onClick={() => startEdit(note)}>
                        Edit
                      </button>
                      <button className="link-btn link-btn--danger" onClick={() => onDelete(note.id)}>
                        Delete
                      </button>
                    </span>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
