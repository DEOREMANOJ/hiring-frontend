import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

const statusColors = {
  APPLIED: "#2563eb",
  SHORTLISTED: "#7c3aed",
  INTERVIEW: "#d97706",
  OFFERED: "#16a34a",
  REJECTED: "#dc2626",
};

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/applications/my")
      .then((res) => setApplications(res.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load applications"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 16px" }}>
        <h2>My Applications</h2>

        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && applications.length === 0 && (
          <p>You have not applied to any jobs yet.</p>
        )}

        {applications.map((a) => (
          <div key={a.id} style={{ border: "1px solid #ccc", borderRadius: 6, padding: 14,
                                   marginBottom: 12, display: "flex",
                                   justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ margin: "0 0 6px" }}>{a.jobTitle}</h3>
              <div>{a.location}</div>
              <div style={{ fontSize: 13, color: "#555" }}>
                Applied on {new Date(a.appliedAt).toLocaleDateString()}
              </div>
            </div>
            <span style={{ background: statusColors[a.status], color: "white",
                           padding: "4px 12px", borderRadius: 12, fontSize: 13 }}>
              {a.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}