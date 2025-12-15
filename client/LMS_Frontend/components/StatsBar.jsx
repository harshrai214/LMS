
import "../style/StatsBar.css";

function StatsBar({ leads }) {
  const total = leads.length;
  const website = leads.filter((l) => l.source === "website").length;
  const meta = leads.filter((l) => l.source === "meta").length;
  const google = leads.filter((l) => l.source === "google").length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <p className="stat-label">Total leads</p>
        <p className="stat-value">{total}</p>
        <div className="stat-pill">
          <span className="stat-dot" />
          <span>All channels</span>
        </div>
      </div>

      <div className="stat-card">
        <p className="stat-label">Website</p>
        <p className="stat-value">{website}</p>
        <div className="stat-pill">
          <span className="stat-dot website" />
          <span>Site forms</span>
        </div>
      </div>

      <div className="stat-card">
        <p className="stat-label">Meta</p>
        <p className="stat-value">{meta}</p>
        <div className="stat-pill">
          <span className="stat-dot meta" />
          <span>FB / IG ads</span>
        </div>
      </div>

      <div className="stat-card">
        <p className="stat-label">Google</p>
        <p className="stat-value">{google}</p>
        <div className="stat-pill">
          <span className="stat-dot google" />
          <span>Google lead forms</span>
        </div>
      </div>
    </div>
  );
}

export default StatsBar;
