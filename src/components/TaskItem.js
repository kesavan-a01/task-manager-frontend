// Displays a single task with edit/delete/status options

import React from "react";

function TaskItem({ task, onDelete, onEdit, onStatusChange }) {
  return (
    <div className={`task-card status-${task.status}`}>
      <div className="task-header">
        <h4>{task.title}</h4>
        <span className={`badge ${task.status}`}>{task.status}</span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      {task.dueDate && (
        <p className="task-due">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button onClick={() => onEdit(task)}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
