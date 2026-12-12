import TaskItem from './TaskItem';

export default function TaskList({ tasks, filter, onToggle, onDelete }) {
  const visible = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  if (visible.length === 0) {
    const messages = {
      all: "No tasks yet — add one above!",
      active: "No active tasks. Great job!",
      completed: "Nothing completed yet.",
    };
    return <p className="empty-state">{messages[filter]}</p>;
  }

  return (
    <ul className="task-list">
      {visible.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
