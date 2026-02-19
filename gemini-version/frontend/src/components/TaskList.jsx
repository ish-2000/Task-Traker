import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "2rem",
          background: "#fff",
          borderRadius: "10px",
          boxShadow: "var(--shadow)",
        }}
      >
        No tasks yet. Start by creating one 🚀
      </div>
    );
  }

  return tasks.map((task) => (
    <TaskCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
  ));
}
