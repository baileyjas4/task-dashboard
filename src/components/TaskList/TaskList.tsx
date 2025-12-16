import React from 'react';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import type { DropResult } from 'react-beautiful-dnd';
// FIX: Use 'type' keyword for importing types/interfaces
import type { TaskListProps, SortBy, SortOrder } from '../../types'; 
import TaskItem from './TaskItem';

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onReorderTasks,
  currentSort,
  onSortChange,
}) => {

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const startIndex = result.source.index;
    const endIndex = result.destination.index;

    const newTasks = Array.from(tasks);
    const [removed] = newTasks.splice(startIndex, 1);
    newTasks.splice(endIndex, 0, removed);

    onReorderTasks(newTasks);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, sortOrder] = e.target.value.split(':') as [SortBy, SortOrder];
    onSortChange(sortBy, sortOrder);
  };

  return (
    <div className="task-list-container">
      <div className="list-controls">
        <label htmlFor="sort-by">Sort By:</label>
        <select id="sort-by" value={`${currentSort.sortBy}:${currentSort.sortOrder}`} onChange={handleSortChange}>
          <option value="createdAt:desc">Newest First</option>
          <option value="createdAt:asc">Oldest First</option>
          <option value="dueDate:asc">Due Date (Soonest)</option>
          <option value="dueDate:desc">Due Date (Latest)</option>
          <option value="priority:desc">Priority (High to Low)</option>
          <option value="priority:asc">Priority (Low to High)</option>
        </select>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="tasks-droppable">
          {(provided) => (
            <div
              className="task-list"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {tasks.length === 0 ? (
                <p className="empty-message">No tasks found. Try adjusting your filters or adding a new task!</p>
              ) : (
                tasks.map((task, index) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    index={index}
                    onUpdateTask={onUpdateTask}
                    onDeleteTask={onDeleteTask}
                  />
                ))
              )}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default TaskList;