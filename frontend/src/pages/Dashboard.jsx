import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api.get("/dashboard/stats").then(res => setStats(res.data.data))
      .catch(() => setError("Could not load dashboard. Is the backend running?"));
  }, []);
  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p>Loading dashboard...</p>;
  return <main>
    <div className="page-heading"><div><h1>Dashboard</h1><p>Your job search at a glance.</p></div><Link className="button" to="/applications/new">Add application</Link></div>
    <section className="stats-grid">
      <div className="stat-card"><span>Total applications</span><strong>{stats.total}</strong></div>
      {Object.entries(stats.byStatus).map(([name, count]) => <div className="stat-card" key={name}><span>{name}</span><strong>{count}</strong></div>)}
    </section>
    <Link to="/applications">View all applications →</Link>
  </main>;
}
