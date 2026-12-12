export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item${task.completed ? ' completed' : ''}`}>
      <button
        className="toggle-btn"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark as active' : 'Mark as completed'}
        title={task.completed ? 'Mark as active' : 'Mark as completed'}
      >
        <span className="checkbox">{task.completed ? '✓' : ''}</span>
      </button>

      <span className="task-text">{task.text}</span>

      <button
        className="btn btn-delete"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        title="Delete task"
      >
        ✕
      </button>
    </li>
  );
}
