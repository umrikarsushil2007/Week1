function StatusPanel({ status, onToggleStatus }) {
  return (
    <div className="card">
      <button onClick={onToggleStatus}>
        Toggle Status
      </button>
    </div>
  );
}

export default StatusPanel;
