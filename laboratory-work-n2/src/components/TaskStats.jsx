export default function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const remaining = total - completed;

  return (
    <div className="stats">
      <div className="stat-card">
        <span className="stat-number">{total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-card stat-active">
        <span className="stat-number">{remaining}</span>
        <span className="stat-label">Remaining</span>
      </div>
      <div className="stat-card stat-done">
        <span className="stat-number">{completed}</span>
        <span className="stat-label">Completed</span>
      </div>
    </div>
  );
}
