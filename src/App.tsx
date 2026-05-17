import { useState } from 'react';
import './App.css';
import type { Task } from './types';
import { useTasks } from './hooks/useTasks';
import { useTheme } from './hooks/useTheme';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';
import { Stats } from './components/Stats';
import { Sun, Moon, CheckSquare, X } from 'lucide-react';

function App() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    reorderTasks,
    filters,
    setFilters,
    stats
  } = useTasks();

  const { theme, toggleTheme } = useTheme();
  
  const [viewMode, setViewMode] = useState<'list' | 'card'>('list');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingTask(null);
    setIsModalOpen(false);
  };

  const handleFormSubmit = (taskData: Omit<Task, 'id' | 'status' | 'order' | 'createdAt'>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
      handleCloseModal();
    } else {
      addTask(taskData);
    }
  };

  return (
    <div className="app-container">
      <header className="header glass">
        <h1>
          <CheckSquare className="text-primary" size={28} />
          TaskFlow
        </h1>
        <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
        </button>
      </header>

      <main className="main-content">
        <aside className="sidebar">
          <Stats stats={stats} />
          <TaskForm onSubmit={handleFormSubmit} />
        </aside>

        <section className="tasks-section">
          <FilterBar filters={filters} setFilters={setFilters} />
          
          <TaskList
            tasks={tasks}
            onEdit={handleEditClick}
            onDelete={deleteTask}
            onToggleStatus={toggleTaskStatus}
            onReorder={reorderTasks}
            viewMode={viewMode}
            setViewMode={setViewMode}
          />
        </section>
      </main>

      {/* Edit Modal */}
      {isModalOpen && editingTask && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content glass" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <button className="modal-close" onClick={handleCloseModal}>
                <X size={24} />
              </button>
            </div>
            <TaskForm 
              onSubmit={handleFormSubmit}
              initialData={editingTask}
              onCancel={handleCloseModal}
              isEdit={true}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
