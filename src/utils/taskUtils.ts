import type { Task, FilterOptions, SortBy, SortOrder, TaskFormErrors } from '../types';
import { v4 as uuidv4 } from 'uuid';

// --- Data Persistence (omitted for brevity, remains the same) ---

const STORAGE_KEY = 'taskDashboardTasks';

export const loadTasksFromStorage = (): Task[] => {
  try {
    const json = localStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Error loading tasks from storage:', error);
    return [];
  }
};

export const saveTasksToStorage = (tasks: Task[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks to storage:', error);
  }
};

// --- Task Creation & Validation ---

export const createTask = (data: Omit<Task, 'id' | 'createdAt'>): Task => ({
  id: uuidv4(),
  createdAt: Date.now(),
  ...data,
});

// FIX: Set the return type explicitly to TaskFormErrors
export const validateTaskForm = (taskData: Omit<Task, 'id' | 'createdAt'>): TaskFormErrors => {
  // Use TaskFormErrors for the local variable
  const errors: TaskFormErrors = {}; 

  if (!taskData.title.trim()) {
    errors.title = 'Title is required.';
  }
  if (!taskData.description.trim()) {
    errors.description = 'Description is required.';
  }
  if (!taskData.dueDate) {
    errors.dueDate = 'Due Date is required.';
  }
  // The errors object correctly holds string messages for fields

  return errors;
};

// --- Filtering, Sorting, Formatting (omitted for brevity, remains the same) ---

const priorityMap = { 'High': 3, 'Medium': 2, 'Low': 1 };

export const filterTasks = (tasks: Task[], filters: FilterOptions): Task[] => {
  const { statusFilter, priorityFilter, searchTerm } = filters;
  const lowerSearchTerm = searchTerm.toLowerCase();

  return tasks.filter(task => {
    const isStatusMatch = statusFilter === 'All' || task.status === statusFilter;
    const isPriorityMatch = priorityFilter === 'All' || task.priority === priorityFilter;
    const isSearchMatch = task.title.toLowerCase().includes(lowerSearchTerm) ||
                          task.description.toLowerCase().includes(lowerSearchTerm);
    return isStatusMatch && isPriorityMatch && isSearchMatch;
  });
};

export const sortTasks = (tasks: Task[], sortBy: SortBy, sortOrder: SortOrder): Task[] => {
  return [...tasks].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'dueDate':
        if (a.dueDate < b.dueDate) comparison = -1;
        else if (a.dueDate > b.dueDate) comparison = 1;
        break;
      case 'createdAt':
        comparison = a.createdAt - b.createdAt;
        break;
      case 'priority':
        comparison = priorityMap[a.priority] - priorityMap[b.priority];
        break;
      default:
        comparison = 0;
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};