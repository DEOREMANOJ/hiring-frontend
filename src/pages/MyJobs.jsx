import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/jobs/mine")
      .then((res) => setJobs(res.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load jobs"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 16px" }}>
        <h2>My Jobs</h2>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && jobs.length === 0 && <p>You have not posted any jobs yet.</p>}

        {jobs.map((job) => (
          <div key={job.id} style={{ border: "1px solid #ccc", borderRadius: 6, padding: 14, marginBottom: 12,
                                     display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ margin: "0 0 6px" }}>{job.title}</h3>
              <div>{job.location} | Salary: {job.salary}</div>
              <div style={{ fontSize: 13, color: "#555" }}>Skills: {job.skills}</div>
            </div>
            <Link to={`/jobs/${job.id}/applicants`}>View applicants</Link>
          </div>
        ))}
      </div>
    </div>
  );
}