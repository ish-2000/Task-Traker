export default function Filters({ filters, setFilters }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "1rem" }}>
      <input
        placeholder="Search..."
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
      />
      <select
        value={filters.status}
        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
      >
        <option value="">All Status</option>
        <option>TODO</option>
        <option>IN_PROGRESS</option>
        <option>DONE</option>
      </select>
      <select
        value={filters.priority}
        onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
      >
        <option value="">All Priority</option>
        <option>LOW</option>
        <option>MEDIUM</option>
        <option>HIGH</option>
      </select>
    </div>
  );
}
