import { STATUSES, EMPLOYEES } from '../api/mockData';

export default function SearchFilterBar({ filters, onChange, onReset }) {
  function set(field, value) {
    onChange({ ...filters, [field]: value });
  }

  const hasActiveFilters =
    filters.search || filters.status || filters.employee || filters.dateFrom || filters.dateTo;

  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <input
          type="text"
          placeholder="Search by name, mobile or email…"
          value={filters.search}
          onChange={(e) => set('search', e.target.value)}
          aria-label="Search leads"
        />
      </div>

      <div className="filter-bar__row">
        <select value={filters.status} onChange={(e) => set('status', e.target.value)} aria-label="Filter by status">
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select value={filters.employee} onChange={(e) => set('employee', e.target.value)} aria-label="Filter by employee">
          <option value="">All Employees</option>
          {EMPLOYEES.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>

        <div className="filter-bar__dates">
          <label>
            From
            <input type="date" value={filters.dateFrom} onChange={(e) => set('dateFrom', e.target.value)} />
          </label>
          <label>
            To
            <input type="date" value={filters.dateTo} onChange={(e) => set('dateTo', e.target.value)} />
          </label>
        </div>

        <button className="btn btn-secondary" onClick={onReset} disabled={!hasActiveFilters}>
          Reset Filters
        </button>
      </div>
    </div>
  );
}
