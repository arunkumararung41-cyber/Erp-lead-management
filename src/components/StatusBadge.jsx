const COLORS = {
  New: 'badge--new',
  Contacted: 'badge--contacted',
  Qualified: 'badge--qualified',
  'Follow-Up': 'badge--followup',
  Converted: 'badge--converted',
  Lost: 'badge--lost'
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${COLORS[status] || ''}`}>{status}</span>;
}
