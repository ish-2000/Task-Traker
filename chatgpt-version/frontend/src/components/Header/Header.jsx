import styles from './Header.module.css';

const Header = ({ onAddTask }) => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Task Tracker</h1>
      <button className={styles.addBtn} onClick={onAddTask}>
        + Add Task
      </button>
    </header>
  );
};

export default Header;
