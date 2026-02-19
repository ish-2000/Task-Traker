import TaskCard from '../TaskCard/TaskCard';
import styles from './TaskList.module.css';

const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No tasks found. Click <strong>+ Add Task</strong> to get started.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default TaskList;
