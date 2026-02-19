import { useState, useEffect, useCallback } from 'react';
import { taskService } from './services/api';
import Header from './components/Header/Header';
import Filters from './components/Filters/Filters';
import TaskList from './components/TaskList/TaskList';
import TaskForm from './components/TaskForm/TaskForm';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    try {
      const { data } = await taskService.getAll(filters);
      setTasks(data.data);
    } catch (err) {
      alert('Failed to fetch tasks. Make sure the backend is running.');
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateOrUpdate = async (formData) => {
    setLoading(true);
    try {
      if (editingTask) {
        await taskService.update(editingTask._id, formData);
      } else {
        await taskService.create(formData);
      }
      setIsFormOpen(false);
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      alert('Operation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await taskService.delete(id);
      fetchTasks();
    } catch (err) {
      alert('Delete failed. Please try again.');
    }
  };

  const openAddForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  return (
    <div className="app-container">
      <Header onAddTask={openAddForm} />

      <main className="content">
        <Filters filters={filters} setFilters={setFilters} />

        {isFormOpen && (
          <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setIsFormOpen(false)}>
            <TaskForm
              onSubmit={handleCreateOrUpdate}
              initialData={editingTask}
              onCancel={() => setIsFormOpen(false)}
              loading={loading}
            />
          </div>
        )}

        <TaskList
          tasks={tasks}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}

export default App;
