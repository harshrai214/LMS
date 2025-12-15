import "../style/Filters.css";

function Filters({ source, status, onSourceChange, onStatusChange }) {
  return (
    <div className="filters-card">
      <h2 className="filters-title">Filters</h2>
      <div className="filters-row">
        <div className="filter-group">
          <p className="filter-label">Source</p>
          <select
            className="filter-select"
            value={source}
            onChange={(e) => onSourceChange(e.target.value)}
          >
            <option value="all">All sources</option>
            <option value="website">Website</option>
            <option value="meta">Meta</option>
            <option value="google">Google</option>
          </select>
        </div>

        <div className="filter-group">
          <p className="filter-label">Status</p>
          <select
            className="filter-select"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="new">New</option>
            <option value="in-progress">In progress</option>
            <option value="converted">Converted</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Filters;
