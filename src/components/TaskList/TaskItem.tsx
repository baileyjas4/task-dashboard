import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import type { TaskItemProps } from '../../types';
import { formatDate } from '../../utils/taskUtils';

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdateTask, onDeleteTask, index }) => {
  
  const handleStatusToggle = () => {
    const newStatus = task.status === 'Done' ? 'To Do' : 'Done';
    onUpdateTask({ ...task, status: newStatus });
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${task.title}"?`)) {
      onDeleteTask(task.id);
    }
  };

  const isDone = task.status === 'Done';
  const priorityClass = `priority-${task.priority.toLowerCase()}`;

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          className={`task-card ${priorityClass} ${isDone ? 'task-done' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          {/* Visual Strip for Priority */}
          <div className="priority-strip"></div>

          <div className="task-content">
            <div className="task-header">
               {/* Checkbox moved to header for better flow */}
               <input
                type="checkbox"
                className="status-checkbox"
                checked={isDone}
                onChange={handleStatusToggle}
                title="Mark as Done"
              />
              <h4 className="task-title">{task.title}</h4>
            </div>
            
            <p className="task-desc">{task.description}</p>
            
            <div className="task-meta">
              <span className="meta-badge">📅 {formatDate(task.dueDate)}</span>
              <span className="meta-badge">⚡ {task.priority} Priority</span>
            </div>
          </div>

          <div className="task-actions">
            <button className="btn-delete" onClick={handleDelete}>Delete</button>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskItem;