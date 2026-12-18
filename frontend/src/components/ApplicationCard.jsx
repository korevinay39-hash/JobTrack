import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ApplicationCard({ application, onDelete }) {
  return (
    <article className="application-card">
      <div>
        <h3>{application.title}</h3>
        <p>{application.company} {application.location && `• ${application.location}`}</p>
        <StatusBadge status={application.status} />
      </div>
      <div className="card-actions">
        <Link className="button secondary" to={`/applications/${application._id}/edit`}>Edit</Link>
        <button className="danger" onClick={() => onDelete(application._id)}>Delete</button>
      </div>
    </article>
  );
}
