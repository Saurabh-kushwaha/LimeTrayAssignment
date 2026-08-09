import React from 'react';
import { Draggable } from '@hello-pangea/dnd';

export const TaskItem = React.memo(function TaskItem({ task, index, toggleTask, deleteTask }) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <li
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`task-item ${task.completed ? 'completed' : ''} ${
            snapshot.isDragging ? 'dragging' : ''
          }`}
          style={{ ...provided.draggableProps.style }}
        >
          <div className="task-content">
            <label className="checkbox-container">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                id={`task-check-${task.id}`}
              />
              <span className="checkmark"></span>
            </label>
            <span className="task-text">{task.text}</span>
          </div>
          <button
            type="button"
            className="btn-delete"
            onClick={() => deleteTask(task.id)}
            id={`task-delete-${task.id}`}
            aria-label={`Delete task ${task.text}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </li>
      )}
    </Draggable>
  );
});

export default TaskItem;
