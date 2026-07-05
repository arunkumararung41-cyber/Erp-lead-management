import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/validators';

export default function LeadTable({ leads, onView, onEdit }) {
  return (
    <div className="table-wrapper">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Lead Name</th>
            <th>Mobile Number</th>
            <th>Email</th>
            <th>Lead Status</th>
            <th>Assigned Employee</th>
            <th>Created Date</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td data-label="Lead Name">{lead.name}</td>
              <td data-label="Mobile Number">{lead.mobile}</td>
              <td data-label="Email">{lead.email}</td>
              <td data-label="Lead Status">
                <StatusBadge status={lead.status} />
              </td>
              <td data-label="Assigned Employee">{lead.assignedEmployee}</td>
              <td data-label="Created Date">{formatDate(lead.createdDate)}</td>
              <td data-label="Actions" className="col-actions">
                <button className="link-btn" onClick={() => onView(lead)}>
                  View
                </button>
                <button className="link-btn" onClick={() => onEdit(lead)}>
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
