import type { Dispatch, SetStateAction } from 'react';

// --- Data Structures ---

/** Defines the core structure of a Task */
export interface Task {
  id: string; // Unique identifier
  title: string;
  description: string;
  dueDate: string; // 'YYYY-MM-DD'
  priority: 'Low' | 'Medium' | 'High';
  status: 'To Do' | 'In Progress' | 'Done';
  createdAt: number; // Timestamp
}

// --- Form & Validation Types ---

export type TaskFormData = Omit<Task, 'id' | 'createdAt'>;

export type TaskFormErrors = Partial<Record<keyof TaskFormData, string>>; 

// --- Filtering & Sorting ---

/** Defines the current active filters */
export interface FilterOptions {
  statusFilter: Task['status'] | 'All';
  priorityFilter: Task['priority'] | 'All';
  searchTerm: string;
}

/** Defines the available sorting options */
export type SortBy = 'dueDate' | 'priority' | 'createdAt';
export type SortOrder = 'asc' | 'desc';

// --- Action Handlers (Specific to TaskList component) ---
export interface TaskListActionHandlers {
  onUpdateTask: (updatedTask: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onReorderTasks: (reorderedTasks: Task[]) => void;
  onSortChange: (sortBy: SortBy, sortOrder: SortOrder) => void;
}

// --- Full Action Handlers (Used by App/Dashboard/Form) ---
export interface TaskActionHandlers extends TaskListActionHandlers {
  onAddTask: (data: Omit<Task, 'id' | 'createdAt'>) => void;
}

// --- State Setters ---
export interface TaskStateSetters {
  setTasks: Dispatch<SetStateAction<Task[]>>;
  setFilters: Dispatch<SetStateAction<FilterOptions>>;
  setSort: Dispatch<SetStateAction<{ sortBy: SortBy, sortOrder: SortOrder }>>;
}

// --- Dashboard & Root Props (Theme related properties removed) ---
export interface DashboardProps extends TaskStateSetters, TaskActionHandlers {
  // Core data
  tasks: Task[];
  filters: FilterOptions;
  sort: { sortBy: SortBy, sortOrder: SortOrder };
}

// --- Component Props (Remaining component props untouched) ---

export interface TaskListProps extends TaskListActionHandlers { 
  tasks: Task[];
  currentSort: { sortBy: SortBy, sortOrder: SortOrder };
}

export interface TaskItemProps {
  task: Task;
  onUpdateTask: (updatedTask: Task) => void;
  onDeleteTask: (taskId: string) => void;
  index: number;
}

export interface TaskFormProps {
  onAddTask: (newTask: Omit<Task, 'id' | 'createdAt'>) => void;
}

export interface TaskFilterProps {
  currentFilters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void; 
}