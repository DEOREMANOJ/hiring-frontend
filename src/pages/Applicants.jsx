import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";
import Navbar from "../components/Navbar";

const nextStatuses = {
  APPLIED: ["SHORTLISTED", "REJECTED"],
  SHORTLISTED: ["INTERVIEW", "REJECTED"],
  INTERVIEW: ["OFFERED", "REJECTED"],
  OFFERED: [],
  REJECTED: [],
};

const statusColors = {
  APPLIED: "#2563eb", SHORTLISTED: "#7c3aed", INTERVIEW: "#d97706",
  OFFERED: "#16a34a", REJECTED: "#dc2626",
};

export default function Applicants() {
  const { jobId } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    api.get(`/jobs/${jobId}/applicants`)
      .then((res) => setApplicants(res.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load applicants"))
      .finally(() => setLoading(false));
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [jobId]);

  const changeStatus = async (applicationId, status) => {
    if (!status) return;
    setError("");
    try {
      await api.patch(`/applications/${applicationId}/status`, { status });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not update status");
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 16px" }}>
        <Link to="/my-jobs">&larr; Back to My Jobs</Link>
        <h2>Applicants</h2>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && applicants.length === 0 && <p>No one has applied yet.</p>}

        {applicants.map((a) => (
          <div key={a.id} style={{ border: "1px solid #ccc", borderRadius: 6, padding: 14, marginBottom: 12,
                                   display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ margin: "0 0 6px" }}>{a.candidateName}</h3>
              <div>{a.candidateEmail}</div>
              <div style={{ fontSize: 13, color: "#555" }}>
                Applied on {new Date(a.appliedAt).toLocaleDateString()}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <span style={{ background: statusColors[a.status], color: "white",
                             padding: "4px 12px", borderRadius: 12, fontSize: 13 }}>
                {a.status}
              </span>
              <div style={{ marginTop: 8 }}>
                {nextStatuses[a.status].length > 0 ? (
                  <select value="" onChange={(e) => changeStatus(a.id, e.target.value)}>
                    <option value="">Move to...</option>
                    {nextStatuses[a.status].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                ) : (
                  <span style={{ fontSize: 13, color: "#555" }}>Final status</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}