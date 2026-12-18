import { useEffect, useState } from "react";
import api from "../services/api";
import ApplicationCard from "../components/ApplicationCard";

export default function ApplicationsList() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState("");

  async function load() {
    try {
      const res = await api.get("/applications", { params: { search, status, page, limit: 8 } });
      setItems(res.data.data); setPages(res.data.pagination.pages || 1); setError("");
    } catch { setError("Could not load applications. Check backend connection."); }
  }
  useEffect(() => { load(); }, [search, status, page]);

  async function remove(id) {
    if (!window.confirm("Delete this application?")) return;
    try { await api.delete(`/applications/${id}`); load(); }
    catch { setError("Delete failed."); }
  }

  return <main>
    <div className="page-heading"><div><h1>Applications</h1><p>Track every opportunity in one place.</p></div></div>
    <div className="filters">
      <input value={search} onChange={e => { setPage(1); setSearch(e.target.value); }} placeholder="Search title, company..." />
      <select value={status} onChange={e => { setPage(1); setStatus(e.target.value); }}>
        <option value="">All statuses</option><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option>
      </select>
    </div>
    {error && <p className="error">{error}</p>}
    {items.length ? items.map(item => <ApplicationCard key={item._id} application={item} onDelete={remove} />) : <p className="empty">No applications found. Add your first job application.</p>}
    <div className="pagination"><button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} of {pages}</span><button disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button></div>
  </main>;
}
