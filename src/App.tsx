import { useState, useEffect, useMemo, useCallback } from 'react';
import type { 
  Task, 
  FilterOptions, 
  SortBy, 
  SortOrder, 
  DashboardProps, 
  TaskActionHandlers
} from './types';
import Dashboard from './components/Dashboard/Dashboard'; 
import { loadTasksFromStorage, saveTasksToStorage, createTask, filterTasks, sortTasks } from './utils/taskUtils';

// Helper function to update the array immutably
const updateTaskInArray = (tasks: Task[], updatedTask: Task): Task[] => {
  return tasks.map(task => task.id === updatedTask.id ? updatedTask : task);
};

const App = () => {
  const [tasks, setTasks] = useState<Task[]>(loadTasksFromStorage);
  const [filters, setFilters] = useState<FilterOptions>({
    statusFilter: 'All',
    priorityFilter: 'All',
    searchTerm: '',
  });
  const [sort, setSort] = useState<{ sortBy: SortBy, sortOrder: SortOrder }>({
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  // REMOVED: Theme state and logic

  // --- Side Effect for Data Persistence ---
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  // --- Task Management Functions ---
  const handleAddTask: TaskActionHandlers['onAddTask'] = useCallback((data) => {
    const newTask = createTask(data);
    setTasks(prev => [...prev, newTask]);
  }, []);

  const handleUpdateTask: TaskActionHandlers['onUpdateTask'] = useCallback((updatedTask) => {
    setTasks(prev => updateTaskInArray(prev, updatedTask));
  }, []);

  const handleDeleteTask: TaskActionHandlers['onDeleteTask'] = useCallback((taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }, []);

  const handleReorderTasks: TaskActionHandlers['onReorderTasks'] = useCallback((reorderedTasks) => {
    setTasks(reorderedTasks);
  }, []);

  const handleSortChange: TaskActionHandlers['onSortChange'] = useCallback((sortBy, sortOrder) => {
    setSort({ sortBy, sortOrder });
  }, []);
  
  // --- Filtered and Sorted Tasks Memo ---
  const filteredAndSortedTasks = useMemo(() => {
    const filtered = filterTasks(tasks, filters);
    return sortTasks(filtered, sort.sortBy, sort.sortOrder);
  }, [tasks, filters, sort]);

  // REMOVED: useEffect for applying theme to body

  // Consolidate all props for the Dashboard component
  const dashboardProps: DashboardProps = {
    // State management props
    tasks: filteredAndSortedTasks,
    setTasks: setTasks,
    filters,
    setFilters,
    sort,
    setSort,
    
    // REMOVED: Theme props

    // Action handlers
    onAddTask: handleAddTask,
    onUpdateTask: handleUpdateTask,
    onDeleteTask: handleDeleteTask,
    onReorderTasks: handleReorderTasks,
    onSortChange: handleSortChange,
  };

  return <Dashboard {...dashboardProps} />;
};

export default App;