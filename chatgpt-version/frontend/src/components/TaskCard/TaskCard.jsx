import styles from './TaskCard.module.css';
import { formatDate } from '../../utils/formatDate';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const confirmDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task._id);
    }
  };

  const statusClass = task.status.toLowerCase().replace('_', '');

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={`${styles.badge} ${styles[task.priority.toLowerCase()]}`}>
          {task.priority}
        </span>
        <span className={`${styles.status} ${styles[statusClass]}`}>
          {task.status.replace('_', ' ')}
        </span>
      </div>
      <h3 className={styles.title}>{task.title}</h3>
      <p className={styles.desc}>{task.description || 'No description provided.'}</p>
      <div className={styles.footer}>
        <span className={styles.date}>Due: {formatDate(task.dueDate)}</span>
        <div className={styles.actions}>
          <button onClick={() => onEdit(task)} className={styles.editBtn}>Edit</button>
          <button onClick={confirmDelete} className={styles.deleteBtn}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
