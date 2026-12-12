import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('');
  const [shake, setShake] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    onAdd(text.trim());
    setText('');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className={`task-input${shake ? ' shake' : ''}`}
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        maxLength={200}
        aria-label="New task"
      />
      <button className="btn btn-add" type="submit">
        Add Task
      </button>
    </form>
  );
}
