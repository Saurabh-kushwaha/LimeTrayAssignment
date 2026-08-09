import React, { useState, useCallback } from 'react';
import { useTasks } from '../context/TaskContext';

export function TaskForm() {
  const { addTask } = useTasks();
  const [text, setText] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError(true);
      return;
    }
    addTask(text);
    setText('');
    setError(false);
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (e.target.value.trim()) {
      setError(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="input-group">
        <input
          type="text"
          id="task-input"
          value={text}
          onChange={handleChange}
          placeholder="Add a new task..."
          className={error ? 'input-error' : ''}
          aria-label="New Task Input"
        />
        <button type="submit" className="btn btn-add" id="add-task-btn">
          Add Task
        </button>
      </div>
      {error && <p className="error-message">Task description cannot be empty.</p>}
    </form>
  );
}
export default TaskForm;
