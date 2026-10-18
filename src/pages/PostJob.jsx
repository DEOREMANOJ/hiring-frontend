import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function PostJob() {
  const [form, setForm] = useState({
    title: "", description: "", location: "", salary: "", skills: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/jobs", { ...form, salary: form.salary ? Number(form.salary) : null });
      navigate("/my-jobs");
    } catch (err) {
      const data = err.response?.data;
      setError(data?.errors ? Object.values(data.errors).join(", ") : data?.message || "Could not post job");
    }
  };

  const fieldStyle = { display: "block", width: "100%", marginBottom: 10, padding: 8 };

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 500, margin: "30px auto", padding: "0 16px" }}>
        <h2>Post a Job</h2>
        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} style={fieldStyle} />
          <textarea name="description" placeholder="Description" value={form.description}
                    onChange={handleChange} style={fieldStyle} rows={4} />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} style={fieldStyle} />
          <input name="salary" type="number" placeholder="Salary" value={form.salary} onChange={handleChange} style={fieldStyle} />
          <input name="skills" placeholder="Skills, comma separated (Java, Spring Boot)" value={form.skills}
                 onChange={handleChange} style={fieldStyle} />
          <button type="submit" style={{ padding: "8px 16px" }}>Post job</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}