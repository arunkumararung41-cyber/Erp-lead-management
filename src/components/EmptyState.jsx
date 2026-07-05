export default function EmptyState({ title = 'No leads found', message = 'Try adjusting your search or filters.', action = null }) {
  return (
    <div className="state-panel">
      <div className="empty-icon" aria-hidden="true">📭</div>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
}
