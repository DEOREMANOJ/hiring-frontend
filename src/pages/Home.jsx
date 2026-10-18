import { useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function Home() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState({ keyword: "", location: "", minSalary: "" });
  const [messages, setMessages] = useState({}); // jobId -> text
  const [matches, setMatches] = useState({});   // jobId -> match data

  const loadJobs = async (pageToLoad, currentFilters) => {
    const params = { page: pageToLoad, size: 5 };
    if (currentFilters.keyword) params.keyword = currentFilters.keyword;
    if (currentFilters.location) params.location = currentFilters.location;
    if (currentFilters.minSalary) params.minSalary = currentFilters.minSalary;
    const res = await api.get("/jobs", { params });
    setJobs(res.data.content);
    setPage(res.data.page);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    loadJobs(0, filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadJobs(0, filters);
  };

  const handleApply = async (jobId) => {
    try {
      await api.post(`/jobs/${jobId}/apply`);
      setMessages({ ...messages, [jobId]: "Applied successfully!" });
    } catch (err) {
      setMessages({ ...messages, [jobId]: err.response?.data?.message || "Could not apply" });
    }
  };

  const handleMatch = async (jobId) => {
    try {
      const res = await api.get(`/jobs/${jobId}/match`);
      setMatches({ ...matches, [jobId]: res.data });
    } catch (err) {
      setMessages({ ...messages, [jobId]: err.response?.data?.message || "Could not get match" });
    }
  };

  const inputStyle = { padding: 8, marginRight: 8 };

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 16px" }}>
        <h2>Jobs</h2>

        <form onSubmit={handleSearch} style={{ marginBottom: 20 }}>
          <input placeholder="Keyword (title or skill)" value={filters.keyword} style={inputStyle}
                 onChange={(e) => setFilters({ ...filters, keyword: e.target.value })} />
          <input placeholder="Location" value={filters.location} style={inputStyle}
                 onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
          <input placeholder="Min salary" type="number" value={filters.minSalary} style={inputStyle}
                 onChange={(e) => setFilters({ ...filters, minSalary: e.target.value })} />
          <button type="submit" style={{ padding: 8 }}>Search</button>
        </form>

        {jobs.length === 0 && <p>No jobs found.</p>}

        {jobs.map((job) => (
          <div key={job.id} style={{ border: "1px solid #ccc", borderRadius: 6, padding: 14, marginBottom: 12 }}>
            <h3 style={{ margin: "0 0 6px" }}>{job.title}</h3>
            <div>{job.location} | Salary: {job.salary} | Posted by {job.recruiterName}</div>
            <div style={{ margin: "6px 0" }}>Skills: {job.skills}</div>

            {user?.role === "CANDIDATE" && (
              <div>
                <button onClick={() => handleApply(job.id)} style={{ marginRight: 8 }}>Apply</button>
                <button onClick={() => handleMatch(job.id)}>Check match</button>
              </div>
            )}

            {matches[job.id] && (
              <div style={{ marginTop: 8 }}>
                <b>Match: {matches[job.id].score}%</b><br />
                Matched: {matches[job.id].matchedSkills.join(", ") || "none"}<br />
                Missing: {matches[job.id].missingSkills.join(", ") || "none"}
              </div>
            )}

            {messages[job.id] && <p style={{ margin: "8px 0 0", color: "#b45309" }}>{messages[job.id]}</p>}
          </div>
        ))}

        <div style={{ marginTop: 16 }}>
          <button disabled={page === 0} onClick={() => loadJobs(page - 1, filters)}>Previous</button>
          <span style={{ margin: "0 12px" }}>Page {totalPages === 0 ? 0 : page + 1} of {totalPages}</span>
          <button disabled={page + 1 >= totalPages} onClick={() => loadJobs(page + 1, filters)}>Next</button>
        </div>
      </div>
    </div>
  );
}