
import { useEffect, useState } from "react";
import axios from "axios";
import Filters from "../components/Filters";
import LeadTable from "../components/LeadTable";
import StatsBar from "../components/StatsBar";
import LeadCards from "../components/LeadCards";
import Pagination from "@mui/material/Pagination";

// const API_BASE = import.meta.env.VITE_API_BASE;
const PAGE_SIZE = 9;

function App() {
  const [leads, setLeads] = useState([]);
  const [source, setSource] = useState("all");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editStatus, setEditStatus] = useState("");
  const [editAssignedTo, setEditAssignedTo] = useState("");
  const [alert, setAlert] = useState(null);
  const [page, setPage] = useState(1);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    sourceType: "website", 
    campaign: "",
    keyword: "",
  });

  async function fetchLeads() {
    try {
      setLoading(true);
      const params = {};
      if (source !== "all") params.source = source;
      if (status !== "all") params.status = status;
      const res = await axios.get(`/api/leads`, { params });
      setLeads(res.data);
      setPage(1);
    } catch (err) {
      console.error("Fetch leads error:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLeads();
  }, [source, status]);

  function startEdit(lead) {
    setEditingId(lead._id);
    setEditStatus(lead.status || "new");
    setEditAssignedTo(lead.assignedTo || "");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditStatus("");
    setEditAssignedTo("");
  }

  async function saveEdit() {
    try {
      await axios.put(`/api/leads`, {
        status: editStatus,
        assignedTo: editAssignedTo,
      });
      await fetchLeads();
      cancelEdit();
    } catch (err) {
      console.error("Update lead error:", err);
    }
  }

  function showAlert(message) {
    setAlert(message);
    setTimeout(() => setAlert(null), 3000);
  }

  function handleDownloadCsv() {
    const params = new URLSearchParams();
    if (source !== "all") params.append("source", source);
    if (status !== "all") params.append("status", status);

    const url = `/api/leads/export?${params.toString()}`;
    window.open(url, "_blank");
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }


  async function handleCreateLead(e) {
    e.preventDefault();
    try {
      const basePayload = {
        name: form.name,
        phone: form.phone,
        email: form.email,
        service: form.service,
      };

      if (form.sourceType === "website") {
        await axios.post(`/api/leads/website`, basePayload);
      } else if (form.sourceType === "meta") {
        await axios.post(`/api/leads/meta`, {
          ...basePayload,
          campaign: form.campaign || "Admin Manual Meta Campaign",
        });
      } else if (form.sourceType === "google") {
        await axios.post(`/api/leads/google`, {
          ...basePayload,
          campaign: form.campaign || "Admin Manual Google Campaign",
          keyword: form.keyword || "admin-manual",
        });
      }

      showAlert("Lead created by admin and synced to dashboard.");
      setForm((prev) => ({
        ...prev,
        name: "",
        phone: "",
        email: "",
        service: "",
        campaign: "",
        keyword: "",
      }));
      await fetchLeads();
    } catch (err) {
      console.error("Create admin lead error:", err);
    }
  }

  const totalLeads = leads.length;
  const totalPages = Math.max(1, Math.ceil(totalLeads / PAGE_SIZE));
  const startIndex = (page - 1) * PAGE_SIZE;
  const currentPageLeads = leads.slice(startIndex, startIndex + PAGE_SIZE);

  const handlePageChange = (_event, value) => {
    setPage(value);
  };

  const isMeta = form.sourceType === "meta";
  const isGoogle = form.sourceType === "google";

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <h1 className="app-title">Lead Management System</h1>
          <span className="app-pill">Admin Dashboard</span>
        </div>

        <div className="app-header-actions">
          <button onClick={handleDownloadCsv} className="btn-secondary">
            Download CSV
          </button>
        </div>
      </header>

      <main className="app-main">
        {alert && <div className="admin-alert">{alert}</div>}

        <section className="admin-form-section">
          <h2 className="admin-form-title">Create Lead</h2>
          <form onSubmit={handleCreateLead} className="admin-form">
            <div className="admin-form-field">
              <label className="admin-form-label">Name</label>
              <input
                className="admin-form-input"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                required
              />
            </div>
            <div className="admin-form-field">
              <label className="admin-form-label">Phone</label>
              <input
                className="admin-form-input"
                name="phone"
                value={form.phone}
                onChange={handleFormChange}
                required
              />
            </div>
            <div className="admin-form-field">
              <label className="admin-form-label">Email</label>
              <input
                className="admin-form-input"
                name="email"
                value={form.email}
                onChange={handleFormChange}
              />
            </div>
            <div className="admin-form-field">
              <label className="admin-form-label">Service</label>
              <input
                className="admin-form-input"
                name="service"
                value={form.service}
                onChange={handleFormChange}
              />
            </div>
            <div className="admin-form-field">
              <label className="admin-form-label">Source</label>
              <select
                className="admin-form-select"
                name="sourceType"
                value={form.sourceType}
                onChange={handleFormChange}
              >
                <option value="website">Website</option>
                <option value="meta">Meta Ads</option>
                <option value="google">Google Ads</option>
              </select>
            </div>
            {(isMeta || isGoogle) && (
              <div className="admin-form-field">
                <label className="admin-form-label">Campaign</label>
                <input
                  className="admin-form-input"
                  name="campaign"
                  value={form.campaign}
                  onChange={handleFormChange}
                />
              </div>
            )}
            {isGoogle && (
              <div className="admin-form-field">
                <label className="admin-form-label">Keyword</label>
                <input
                  className="admin-form-input"
                  name="keyword"
                  value={form.keyword}
                  onChange={handleFormChange}
                />
              </div>
            )}
            <button type="submit" className="btn-primary">
              Add Lead
            </button>
          </form>
        </section>

        <StatsBar leads={leads} />

        <Filters
          source={source}
          status={status}
          onSourceChange={setSource}
          onStatusChange={setStatus}
        />

        {loading ? (
          <p style={{ fontSize: "0.85rem", color: "#9ca3af" }}>
            Loading leads…
          </p>
        ) : (
          <>
            <LeadCards
              leads={currentPageLeads}
              editingId={editingId}
              editStatus={editStatus}
              editAssignedTo={editAssignedTo}
              onStartEdit={startEdit}
              onCancelEdit={cancelEdit}
              onChangeStatus={setEditStatus}
              onChangeAssigned={setEditAssignedTo}
              onSaveEdit={saveEdit}
            />

            <div style={{ marginTop: "24px" }}>
              <h2 className="table-title">All leads (table view)</h2>
              <LeadTable
                leads={currentPageLeads}
                editingId={editingId}
                editStatus={editStatus}
                editAssignedTo={editAssignedTo}
                onStartEdit={startEdit}
                onCancelEdit={cancelEdit}
                onChangeStatus={setEditStatus}
                onChangeAssigned={setEditAssignedTo}
                onSaveEdit={saveEdit}
              />
            </div>

            <div
              style={{
                marginTop: "16px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                shape="rounded"
                size="small"
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;


