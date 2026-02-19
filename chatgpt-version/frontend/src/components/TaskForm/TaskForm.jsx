import { useState, useEffect } from 'react';
import styles from './TaskForm.module.css';

const TaskForm = ({ onSubmit, initialData, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM',
    status: 'TODO',
    dueDate: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        dueDate: initialData.dueDate ? initialData.dueDate.split('T')[0] : '',
      });
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.length < 3) {
      setError('Title must be at least 3 characters');
      return;
    }
    setError('');
    onSubmit(formData);
  };

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.heading}>{initialData ? 'Update Task' : 'Create Task'}</h2>

      {error && <p className={styles.error}>{error}</p>}

      <label className={styles.label}>Title</label>
      <input
        className={styles.input}
        type="text"
        name="title"
        placeholder="Task title (min 3 chars)"
        required
        value={formData.title}
        onChange={handleChange}
      />

      <label className={styles.label}>Description</label>
      <textarea
        className={styles.textarea}
        name="description"
        placeholder="Optional description"
        rows={3}
        value={formData.description}
        onChange={handleChange}
      />

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Priority</label>
          <select className={styles.select} name="priority" value={formData.priority} onChange={handleChange}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Status</label>
          <select className={styles.select} name="status" value={formData.status} onChange={handleChange}>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
        </div>
      </div>

      <label className={styles.label}>Due Date</label>
      <input
        className={styles.input}
        type="date"
        name="dueDate"
        value={formData.dueDate}
        onChange={handleChange}
      />

      <div className={styles.actions}>
        <button type="submit" disabled={loading} className={styles.submitBtn}>
          {loading ? 'Saving...' : initialData ? 'Update Task' : 'Create Task'}
        </button>
        <button type="button" onClick={onCancel} className={styles.cancelBtn}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
