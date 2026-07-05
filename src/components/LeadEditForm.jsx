import { useState } from 'react';
import { STATUSES, EMPLOYEES } from '../api/mockData';
import { validateLeadForm } from '../utils/validators';

export default function LeadEditForm({ lead, onCancel, onSave, saving }) {
  const [values, setValues] = useState({
    name: lead.name,
    mobile: lead.mobile,
    email: lead.email,
    status: lead.status,
    assignedEmployee: lead.assignedEmployee
  });
  const [errors, setErrors] = useState({});

  function set(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateLeadForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onSave(values);
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input id="name" value={values.name} onChange={(e) => set('name', e.target.value)} />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="mobile">Mobile</label>
        <input id="mobile" value={values.mobile} onChange={(e) => set('mobile', e.target.value)} />
        {errors.mobile && <span className="form-error">{errors.mobile}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={values.email} onChange={(e) => set('email', e.target.value)} />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="status">Status</label>
        <select id="status" value={values.status} onChange={(e) => set('status', e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.status && <span className="form-error">{errors.status}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="assignedEmployee">Assigned Employee</label>
        <select id="assignedEmployee" value={values.assignedEmployee} onChange={(e) => set('assignedEmployee', e.target.value)}>
          {EMPLOYEES.map((emp) => (
            <option key={emp} value={emp}>
              {emp}
            </option>
          ))}
        </select>
        {errors.assignedEmployee && <span className="form-error">{errors.assignedEmployee}</span>}
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
