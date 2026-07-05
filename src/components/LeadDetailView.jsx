import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/validators';

export default function LeadDetailView({ lead }) {
  return (
    <div className="detail-grid">
      <Field label="Name" value={lead.name} />
      <Field label="Mobile" value={lead.mobile} />
      <Field label="Email" value={lead.email} />
      <Field label="Address" value={lead.address} full />
      <Field label="Course Interested" value={lead.courseInterested} />
      <Field label="Lead Source" value={lead.leadSource} />
      <Field label="Assigned Employee" value={lead.assignedEmployee} />
      <Field label="Created Date" value={formatDate(lead.createdDate)} />
      <Field label="Current Status" value={<StatusBadge status={lead.status} />} />
    </div>
  );
}

function Field({ label, value, full }) {
  return (
    <div className={`detail-field ${full ? 'detail-field--full' : ''}`}>
      <span className="detail-field__label">{label}</span>
      <span className="detail-field__value">{value}</span>
    </div>
  );
}
