import { useEffect, useState, useCallback } from 'react';
import { fetchLeads, fetchLeadById, updateLead, addNote, updateNote, deleteNote } from '../api/mockApi';
import { useDebounce } from '../hooks/useDebounce';
import LeadTable from '../components/LeadTable';
import SearchFilterBar from '../components/SearchFilterBar';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import Modal from '../components/Modal';
import LeadDetailView from '../components/LeadDetailView';
import LeadEditForm from '../components/LeadEditForm';
import NotesPanel from '../components/NotesPanel';

const DEFAULT_FILTERS = { search: '', status: '', employee: '', dateFrom: '', dateTo: '' };

export default function LeadListPage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const debouncedSearch = useDebounce(filters.search, 400);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState('loading'); // loading | success | error | empty
  const [errorMsg, setErrorMsg] = useState('');

  const [viewingLead, setViewingLead] = useState(null);
  const [editingLead, setEditingLead] = useState(null);
  const [saving, setSaving] = useState(false);
  const [noteBusy, setNoteBusy] = useState(false);

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const res = await fetchLeads({
        search: debouncedSearch,
        status: filters.status,
        employee: filters.employee,
        dateFrom: filters.dateFrom,
        dateTo: filters.dateTo,
        page,
        pageSize
      });
      setLeads(res.data);
      setTotal(res.total);
      setStatus(res.data.length === 0 ? 'empty' : 'success');
    } catch (err) {
      setErrorMsg(err.message || 'Unable to load leads.');
      setStatus('error');
    }
  }, [debouncedSearch, filters.status, filters.employee, filters.dateFrom, filters.dateTo, page, pageSize]);

  useEffect(() => {
    load();
  }, [load]);

  // reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filters.status, filters.employee, filters.dateFrom, filters.dateTo, pageSize]);

  function handleResetFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  async function handleView(lead) {
    setViewingLead(lead);
    try {
      const fresh = await fetchLeadById(lead.id);
      setViewingLead(fresh);
    } catch (err) {
      // keep the stale copy but surface the issue
      setErrorMsg(err.message);
    }
  }

  async function handleSaveEdit(values) {
    setSaving(true);
    try {
      await updateLead(editingLead.id, values);
      setEditingLead(null);
      load();
    } catch (err) {
      alert(err.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  }

  async function handleAddNote(text) {
    setNoteBusy(true);
    try {
      await addNote(viewingLead.id, { text, createdBy: 'You' });
      const fresh = await fetchLeadById(viewingLead.id);
      setViewingLead(fresh);
    } catch (err) {
      alert(err.message);
    } finally {
      setNoteBusy(false);
    }
  }

  async function handleUpdateNote(noteId, text) {
    setNoteBusy(true);
    try {
      await updateNote(viewingLead.id, noteId, text);
      const fresh = await fetchLeadById(viewingLead.id);
      setViewingLead(fresh);
    } catch (err) {
      alert(err.message);
    } finally {
      setNoteBusy(false);
    }
  }

  async function handleDeleteNote(noteId) {
    if (!confirm('Delete this note?')) return;
    setNoteBusy(true);
    try {
      await deleteNote(viewingLead.id, noteId);
      const fresh = await fetchLeadById(viewingLead.id);
      setViewingLead(fresh);
    } catch (err) {
      alert(err.message);
    } finally {
      setNoteBusy(false);
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Lead Management</h1>
        <p className="page-subtitle">Track, filter and manage every lead in one place.</p>
      </header>

      <SearchFilterBar filters={filters} onChange={setFilters} onReset={handleResetFilters} />

      {status === 'loading' && <LoadingSpinner label="Loading leads…" />}
      {status === 'error' && <ErrorMessage message={errorMsg} onRetry={load} />}
      {status === 'empty' && (
        <EmptyState
          title="No leads match your search"
          message="Try a different keyword or reset your filters."
          action={
            <button className="btn btn-secondary" onClick={handleResetFilters}>
              Reset Filters
            </button>
          }
        />
      )}

      {status === 'success' && (
        <>
          <LeadTable leads={leads} onView={handleView} onEdit={setEditingLead} />
          <Pagination page={page} pageSize={pageSize} total={total} onPageChange={setPage} onPageSizeChange={setPageSize} />
        </>
      )}

      {viewingLead && (
        <Modal title="Lead Details" onClose={() => setViewingLead(null)} wide>
          <LeadDetailView lead={viewingLead} />
          <hr className="divider" />
          <h3 className="section-title">Notes</h3>
          <NotesPanel
            notes={viewingLead.notes || []}
            onAdd={handleAddNote}
            onUpdate={handleUpdateNote}
            onDelete={handleDeleteNote}
            busy={noteBusy}
          />
        </Modal>
      )}

      {editingLead && (
        <Modal title="Edit Lead" onClose={() => setEditingLead(null)}>
          <LeadEditForm lead={editingLead} onCancel={() => setEditingLead(null)} onSave={handleSaveEdit} saving={saving} />
        </Modal>
      )}
    </div>
  );
}
