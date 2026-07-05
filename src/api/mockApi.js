// Mock REST API layer.
// Swap the internals of these functions for real axios/fetch calls to your backend —
// the function signatures are designed to match typical REST endpoints so the rest
// of the app (hooks/pages) does not need to change.

import { MOCK_LEADS } from './mockData';

const LATENCY = 500;
let DB = JSON.parse(JSON.stringify(MOCK_LEADS)); // in-memory mutable store

function delay(ms = LATENCY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Simulate an occasional server error (disabled by default).
// Set window.__SIMULATE_ERROR__ = true in devtools console to test error states.
function maybeThrow() {
  if (typeof window !== 'undefined' && window.__SIMULATE_ERROR__) {
    throw new Error('Network Error: Unable to reach the server. Please try again.');
  }
}

/**
 * GET /api/leads
 * Supports search, filters, pagination server-side (mocked).
 */
export async function fetchLeads({ search = '', status = '', employee = '', dateFrom = '', dateTo = '', page = 1, pageSize = 10 } = {}) {
  await delay();
  maybeThrow();

  let results = [...DB];

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    results = results.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.mobile.includes(q) ||
        l.email.toLowerCase().includes(q)
    );
  }

  if (status) results = results.filter((l) => l.status === status);
  if (employee) results = results.filter((l) => l.assignedEmployee === employee);

  if (dateFrom) {
    const from = new Date(dateFrom).getTime();
    results = results.filter((l) => new Date(l.createdDate).getTime() >= from);
  }
  if (dateTo) {
    const to = new Date(dateTo).getTime() + 24 * 60 * 60 * 1000 - 1;
    results = results.filter((l) => new Date(l.createdDate).getTime() <= to);
  }

  results.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));

  const total = results.length;
  const start = (page - 1) * pageSize;
  const paginated = results.slice(start, start + pageSize);

  return { data: paginated, total, page, pageSize };
}

/** GET /api/leads/:id */
export async function fetchLeadById(id) {
  await delay(300);
  maybeThrow();
  const lead = DB.find((l) => l.id === id);
  if (!lead) throw new Error('Lead not found.');
  return lead;
}

/** PUT /api/leads/:id */
export async function updateLead(id, updates) {
  await delay(400);
  maybeThrow();
  const idx = DB.findIndex((l) => l.id === id);
  if (idx === -1) throw new Error('Lead not found.');
  DB[idx] = { ...DB[idx], ...updates };
  return DB[idx];
}

/** POST /api/leads/:id/notes */
export async function addNote(leadId, { text, createdBy }) {
  await delay(300);
  maybeThrow();
  const idx = DB.findIndex((l) => l.id === leadId);
  if (idx === -1) throw new Error('Lead not found.');
  const note = {
    id: `n-${Date.now()}`,
    text,
    createdBy: createdBy || 'You',
    createdDate: new Date().toISOString()
  };
  DB[idx].notes = [note, ...DB[idx].notes];
  return note;
}

/** PUT /api/leads/:id/notes/:noteId */
export async function updateNote(leadId, noteId, text) {
  await delay(300);
  maybeThrow();
  const idx = DB.findIndex((l) => l.id === leadId);
  if (idx === -1) throw new Error('Lead not found.');
  const noteIdx = DB[idx].notes.findIndex((n) => n.id === noteId);
  if (noteIdx === -1) throw new Error('Note not found.');
  DB[idx].notes[noteIdx] = { ...DB[idx].notes[noteIdx], text };
  return DB[idx].notes[noteIdx];
}

/** DELETE /api/leads/:id/notes/:noteId */
export async function deleteNote(leadId, noteId) {
  await delay(300);
  maybeThrow();
  const idx = DB.findIndex((l) => l.id === leadId);
  if (idx === -1) throw new Error('Lead not found.');
  DB[idx].notes = DB[idx].notes.filter((n) => n.id !== noteId);
  return true;
}
