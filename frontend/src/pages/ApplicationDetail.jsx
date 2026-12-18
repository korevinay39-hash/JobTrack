import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";

export default function ApplicationDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api.get(`/applications/${id}`).then(r => setItem(r.data.data)).catch(() => setError("Application not found.")); }, [id]);
  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading...</p>;
  return <main><Link to="/applications">← Back</Link><h1>{item.title}</h1><h2>{item.company}</h2><StatusBadge status={item.status} /><p>{item.location}</p><p>{item.description}</p><Link className="button" to={`/applications/${id}/edit`}>Edit</Link></main>;
}
