// src/components/TaskForm/TaskForm.tsx
import React, { useState } from 'react';
import type { TaskFormProps, TaskFormData, TaskFormErrors } from '../../types'; 
import { validateTaskForm } from '../../utils/taskUtils';

const initialFormData: TaskFormData = {
  title: '',
  description: '',
  dueDate: '',
  priority: 'Medium',
  status: 'To Do',
};

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState<TaskFormErrors>({}); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateTaskForm(formData);
    setErrors(validationErrors); 

    if (Object.keys(validationErrors).length === 0) {
      onAddTask(formData);
      setFormData(initialFormData); 
    }
  };

  return (
    // The .task-form class will be styled as a centralized card/box
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>Create New Task</h3>
      
      {/* Title Input (Full Width) */}
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Finish project documentation"
          className={errors.title ? 'input-error' : ''}
        />
        {errors.title && <p className="error-message">{errors.title}</p>}
      </div>

      {/* Description Textarea (Full Width) */}
      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          placeholder="Brief summary of the task"
          className={errors.description ? 'input-error' : ''}
        />
        {errors.description && <p className="error-message">{errors.description}</p>}
      </div>

      {/* Row Split: Priority and Due Date (Half Widths) */}
      <div className="form-row">
        {/* Priority Select */}
        <div className="form-group half-width">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          {errors.priority && <p className="error-message">{errors.priority}</p>}
        </div>

        {/* Due Date Input */}
        <div className="form-group half-width">
          <label htmlFor="dueDate">Due Date *</label>
          <input
            id="dueDate"
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className={errors.dueDate ? 'input-error' : ''}
          />
          {errors.dueDate && <p className="error-message">{errors.dueDate}</p>}
        </div>
      </div>

      <button type="submit" className="submit-button">Add Task</button>
    </form>
  );
};

export default TaskForm;