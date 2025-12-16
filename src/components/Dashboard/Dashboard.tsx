import React from 'react';
import type { DashboardProps } from '../../types';
import TaskList from '../TaskList/TaskList';
import TaskForm from '../TaskForm/TaskForm';
import TaskFilter from '../TaskFilter/TaskFilter';

const Dashboard: React.FC<DashboardProps> = ({
    tasks,
    filters,
    setFilters,
    sort,
    onSortChange,
    onAddTask,
    onUpdateTask,
    onDeleteTask,
    onReorderTasks,
}) => {
    const totalTasks = tasks.length;
    const tasksToDo = tasks.filter(t => t.status === 'To Do').length;
    const tasksDone = tasks.filter(t => t.status === 'Done').length;

    const handleFilterChange = (newFilters: typeof filters) => {
        setFilters(newFilters);
    };

    const handleTaskListSortChange = (sortBy: typeof sort.sortBy, sortOrder: typeof sort.sortOrder) => {
        onSortChange(sortBy, sortOrder);
    };

    return (
        <div className="app-container"> 
            <div className="dashboard-wrapper">
                <header className="dashboard-header">
                    <h1>Task Dashboard</h1>
                </header>

                {/* --- STATS SECTION --- */}
                <section className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-value">{totalTasks}</span>
                        <span className="stat-label">Total Tasks</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">{tasksToDo}</span>
                        <span className="stat-label">Pending</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">{tasksDone}</span>
                        <span className="stat-label">Completed</span>
                    </div>
                </section>

                <div className="main-content-grid">
                    
                    {/* LEFT COLUMN: Create Task */}
                    <aside className="task-creation-panel">
                        <div className="card-box">
                            <TaskForm onAddTask={onAddTask} />
                        </div>
                    </aside>

                    {/* RIGHT COLUMN: Filter & List */}
                    <main className="task-view-panel">
                        
                        {/* Filter Bar */}
                        <div className="filter-bar">
                            <TaskFilter currentFilters={filters} onFilterChange={handleFilterChange} />
                        </div>

                        {/* Task List */}
                        <TaskList
                            tasks={tasks}
                            onUpdateTask={onUpdateTask}
                            onDeleteTask={onDeleteTask}
                            onReorderTasks={onReorderTasks}
                            currentSort={sort}
                            onSortChange={handleTaskListSortChange}
                        />
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;