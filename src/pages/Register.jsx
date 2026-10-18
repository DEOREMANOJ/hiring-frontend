import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "CANDIDATE" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      const data = err.response?.data;
      const details = data?.errors ? Object.values(data.errors).join(", ") : "";
      setError(details || data?.message || "Registration failed");
    }
  };

  const fieldStyle = { display: "block", width: "100%", marginBottom: 10, padding: 8 };

  return (
    <div style={{ maxWidth: 360, margin: "60px auto" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} style={fieldStyle} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} style={fieldStyle} />
        <input name="password" type="password" placeholder="Password (min 6)" value={form.password}
               onChange={handleChange} style={fieldStyle} />
        <select name="role" value={form.role} onChange={handleChange} style={fieldStyle}>
          <option value="CANDIDATE">Candidate</option>
          <option value="RECRUITER">Recruiter</option>
        </select>
        <button type="submit" style={{ padding: "8px 16px" }}>Register</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>Have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}