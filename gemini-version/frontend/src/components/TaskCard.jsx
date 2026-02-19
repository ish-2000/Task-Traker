import { formatDate } from "../utils/formatDate";

const badgeStyle = (type) => ({
  padding: "4px 8px",
  borderRadius: "6px",
  fontSize: "0.75rem",
  fontWeight: 600,
  background:
    type === "HIGH" ? "#fee2e2" : type === "MEDIUM" ? "#fef3c7" : "#e0f2fe",
  color:
    type === "HIGH" ? "#b91c1c" : type === "MEDIUM" ? "#92400e" : "#0369a1",
});

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div
      style={{
        background: "var(--card-bg)",
        padding: "1rem",
        borderRadius: "var(--radius)",
        boxShadow: "var(--shadow)",
        marginBottom: "1rem",
        transition: "transform 0.2s",
      }}
    >
      <h3>{task.title}</h3>
      <p style={{ color: "var(--muted)" }}>{task.description}</p>

      <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
        <span style={badgeStyle(task.priority)}>{task.priority}</span>
        <span style={badgeStyle(task.status)}>{task.status}</span>
      </div>

      <small>Due: {formatDate(task.dueDate)}</small>

      <div style={{ marginTop: "1rem", display: "flex", gap: "10px" }}>
        <button onClick={() => onEdit(task)}>Edit</button>
        <button
          style={{ background: "var(--danger)", color: "#fff" }}
          onClick={() => onDelete(task)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
