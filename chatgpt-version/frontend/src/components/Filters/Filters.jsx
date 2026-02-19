import styles from './Filters.module.css';

const Filters = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleReset = () => {
    setFilters({ status: '', priority: '', search: '' });
  };

  return (
    <div className={styles.filters}>
      <input
        type="text"
        name="search"
        placeholder="Search by title..."
        value={filters.search}
        onChange={handleChange}
        className={styles.input}
      />

      <select name="status" value={filters.status} onChange={handleChange} className={styles.select}>
        <option value="">All Statuses</option>
        <option value="TODO">To Do</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="DONE">Done</option>
      </select>

      <select name="priority" value={filters.priority} onChange={handleChange} className={styles.select}>
        <option value="">All Priorities</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>

      <button onClick={handleReset} className={styles.resetBtn}>Reset</button>
    </div>
  );
};

export default Filters;
