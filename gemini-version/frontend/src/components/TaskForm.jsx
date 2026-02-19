import { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, editingTask, loading }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
    status: "TODO",
    dueDate: "",
  });

  useEffect(() => {
    if (editingTask) {
      setForm({
        ...editingTask,
        dueDate: editingTask.dueDate?.split("T")[0] || "",
      });
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) return;
    onSubmit(form);
    setForm({
      title: "",
      description: "",
      priority: "MEDIUM",
      status: "TODO",
      dueDate: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
      <input
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        style={{ width: "100%", marginTop: "10px", padding: "8px" }}
      />
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option>LOW</option>
          <option>MEDIUM</option>
          <option>HIGH</option>
        </select>
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>TODO</option>
          <option>IN_PROGRESS</option>
          <option>DONE</option>
        </select>
        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />
      </div>
      <button
        type="submit"
        disabled={loading || form.title.trim().length < 3}
        style={{
          marginTop: "10px",
          background: "var(--primary)",
          color: "#fff",
        }}
      >
        {loading ? "Saving..." : editingTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}
