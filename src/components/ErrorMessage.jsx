export default function ErrorMessage({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="state-panel state-panel--error">
      <div className="empty-icon" aria-hidden="true">⚠️</div>
      <h3>Couldn't load data</h3>
      <p>{message}</p>
      {onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
