import React from 'react';
import type { TaskFilterProps, FilterOptions} from '../../types';

const TaskFilter: React.FC<TaskFilterProps> = ({ currentFilters, onFilterChange }) => {
  const { statusFilter, priorityFilter, searchTerm } = currentFilters;

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    onFilterChange({ ...currentFilters, [name]: value } as FilterOptions);
  };

  return (
    <>
      <div className="search-input">
        <input
          type="text"
          name="searchTerm"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={handleFilterChange}
        />
      </div>

      <select
        name="statusFilter"
        value={statusFilter}
        onChange={handleFilterChange}
        style={{ width: '150px' }}
      >
        <option value="All">All Status</option>
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <select
        name="priorityFilter"
        value={priorityFilter}
        onChange={handleFilterChange}
        style={{ width: '150px' }}
      >
        <option value="All">All Priority</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
    </>
  );
};

export default TaskFilter;