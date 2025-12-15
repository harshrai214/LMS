import "../style/LeadCards.css";

function LeadCards({
  leads,
  editingId,
  editStatus,
  editAssignedTo,
  onStartEdit,
  onCancelEdit,
  onChangeStatus,
  onChangeAssigned,
  onSaveEdit,
}) {
  if (!leads.length) {
    return (
      <div className="lead-empty">
        No leads found for current filters.
      </div>
    );
  }

  return (
    <div className="lead-grid">
      {leads.map((lead) => {
        const isEditing = editingId === lead._id;

        let statusClass = "status-new";
        if (lead.status === "converted") statusClass = "status-converted";
        else if (lead.status === "in-progress") statusClass = "status-progress";
        else if (lead.status === "closed") statusClass = "status-closed";

        return (
          <div key={lead._id} className="lead-card">
            <div className="lead-header">
              <div>
                <p className="lead-name">{lead.name}</p>
                <p className="lead-phone">{lead.phone}</p>
              </div>
              <span className={`status-pill ${statusClass}`}>
                {lead.status}
              </span>
            </div>

            <div className="lead-meta">
              <span>
                <strong>Source:</strong> <span>{lead.source}</span>
              </span>
              {lead.campaign && (
                <span>
                  <strong>Campaign:</strong> <span>{lead.campaign}</span>
                </span>
              )}
              <span>
                <strong>Service:</strong> <span>{lead.service || "-"}</span>
              </span>
            </div>

            <div className="lead-assign">
              <span>Assigned to:</span>
              {isEditing ? (
                <input
                  className="lead-assign-input"
                  value={editAssignedTo}
                  onChange={(e) => onChangeAssigned(e.target.value)}
                  placeholder="Assign to"
                />
              ) : (
                <> {" "}{lead.assignedTo || "-"}</>
              )}
            </div>

            <div className="lead-footer">
              <span className="lead-email">{lead.email || ""}</span>

              {isEditing ? (
                <>
                  <select
                    className="small-select"
                    value={editStatus}
                    onChange={(e) => onChangeStatus(e.target.value)}
                  >
                    <option value="new">New</option>
                    <option value="in-progress">In progress</option>
                    <option value="converted">Converted</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button className="btn-chip primary" onClick={onSaveEdit}>
                    Save
                  </button>
                  <button className="btn-chip ghost" onClick={onCancelEdit}>
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  className="btn-chip primary"
                  onClick={() => onStartEdit(lead)}
                >
                  Edit
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default LeadCards;
