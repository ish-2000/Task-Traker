import { useEffect, useState } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Filters from "./components/Filters";
import ConfirmDialog from "./components/ConfirmDialog";
import Toast from "./components/Toast";
import { TaskAPI } from "./services/api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
  });
  const [editingTask, setEditingTask] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    const res = await TaskAPI.getAll(filters);
    setTasks(res.data.data);
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const handleSubmit = async (data) => {
    try {
      setLoading(true);
      if (editingTask) {
        await TaskAPI.update(editingTask._id, data);
        setToast({ message: "Task updated!" });
      } else {
        await TaskAPI.create(data);
        setToast({ message: "Task created!" });
      }
      setEditingTask(null);
      fetchTasks();
    } catch {
      setToast({ message: "Something went wrong", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await TaskAPI.remove(confirmDelete._id);
      setToast({ message: "Task deleted!" });
      setConfirmDelete(null);
      fetchTasks();
    } catch {
      setToast({ message: "Delete failed", type: "error" });
    }
  };

  return (
    <div className="container">
      <Header />
      <TaskForm
        onSubmit={handleSubmit}
        editingTask={editingTask}
        loading={loading}
      />
      <Filters filters={filters} setFilters={setFilters} />
      <TaskList
        tasks={tasks}
        onEdit={setEditingTask}
        onDelete={setConfirmDelete}
      />

      {confirmDelete && (
        <ConfirmDialog
          message="Are you sure you want to delete this task?"
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
