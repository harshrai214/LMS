import "../style/LeadTable.css";

function LeadTable({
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
  return (
    <div className="table-card">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Source</th>
            <th>Campaign</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => {
            const isEditing = editingId === lead._id;

            let statusClass = "status-new";
            if (lead.status === "converted") statusClass = "status-converted";
            else if (lead.status === "in-progress")
              statusClass = "status-progress";
            else if (lead.status === "closed") statusClass = "status-closed";

            return (
              <tr key={lead._id} className="lead-row">
                <td>{lead.name}</td>
                <td>{lead.phone}</td>
                <td>{lead.source}</td>
                <td>{lead.campaign}</td>

                <td>
                  {isEditing ? (
                    <select
                      className="select-compact"
                      value={editStatus}
                      onChange={(e) => onChangeStatus(e.target.value)}
                    >
                      <option value="new">New</option>
                      <option value="in-progress">In progress</option>
                      <option value="converted">Converted</option>
                      <option value="closed">Closed</option>
                    </select>
                  ) : (
                    <span className={`status-pill ${statusClass}`}>
                      {lead.status}
                    </span>
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <input
                      className="input-compact"
                      value={editAssignedTo}
                      onChange={(e) => onChangeAssigned(e.target.value)}
                      placeholder="Assign to"
                    />
                  ) : (
                    lead.assignedTo || "-"
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <div className="actions-cell">
                      <button
                        onClick={onSaveEdit}
                        className="btn-table primary"
                      >
                        Save
                      </button>
                      <button
                        onClick={onCancelEdit}
                        className="btn-table ghost"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onStartEdit(lead)}
                      className="btn-table primary"
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            );
          })}

          {leads.length === 0 && (
            <tr>
              <td colSpan="7" className="table-empty">
                No leads found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default LeadTable;
