export const TaskFilters = ({ filters, onChange, onCreate }) => (
  <section className="toolbar">
    <div className="filters">
      <label htmlFor="status-filter">
        Status
        <select
          id="status-filter"
          value={filters.status}
          onChange={(event) => onChange("status", event.target.value)}
        >
          <option value="all">Semua</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </label>

      <label htmlFor="priority-filter">
        Prioritas
        <select
          id="priority-filter"
          value={filters.priority}
          onChange={(event) => onChange("priority", event.target.value)}
        >
          <option value="all">Semua</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
    </div>

    <button className="btn btn-primary" onClick={onCreate} type="button">
      + Tambah Task
    </button>
  </section>
);
