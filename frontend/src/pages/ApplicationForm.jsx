import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const empty = { title: "", company: "", location: "", description: "", status: "Applied", salary: "", jobType: "", jobUrl: "" };

export default function ApplicationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) api.get(`/applications/${id}`)
      .then(res => setForm({ ...empty, ...res.data.data, salary: res.data.data.salary ?? "" }))
      .catch(() => setError("Could not load this application."));
  }, [id]);

  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault(); setSaving(true); setError("");
    try {
      const payload = {
        title: form.title, company: form.company, location: form.location,
        description: form.description, status: form.status,
        salary: form.salary === "" ? undefined : Number(form.salary),
        jobType: form.jobType, jobUrl: form.jobUrl
      };
      if (id) await api.put(`/applications/${id}`, payload);
      else await api.post("/applications", payload);
      navigate("/applications");
    } catch (err) {
      setError(err.response?.data?.details?.join(", ") || err.response?.data?.message || "Could not save application.");
    } finally { setSaving(false); }
  }

  return <main>
    <h1>{id ? "Edit application" : "Add application"}</h1>
    {error && <p className="error">{error}</p>}
    <form className="job-form" onSubmit={submit}>
      <label>Job title *<input name="title" value={form.title} onChange={change} required /></label>
      <label>Company *<input name="company" value={form.company} onChange={change} required /></label>
      <label>Location<input name="location" value={form.location} onChange={change} /></label>
      <label>Status<select name="status" value={form.status} onChange={change}><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option></select></label>
      <label>Job type<select name="jobType" value={form.jobType} onChange={change}><option value="">Choose type</option><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option></select></label>
      <label>Salary<input type="number" min="0" name="salary" value={form.salary} onChange={change} /></label>
      <label>Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={change} /></label>
      <label className="full">Description<textarea name="description" rows="4" value={form.description} onChange={change} /></label>
      <div className="full form-actions"><button disabled={saving}>{saving ? "Saving..." : "Save application"}</button><button type="button" className="secondary" onClick={() => navigate("/applications")}>Cancel</button></div>
    </form>
  </main>;
}
