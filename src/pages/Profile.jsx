import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Profile() {
  const [skills, setSkills] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/profile").then((res) => setSkills(res.data.skills || ""));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put("/profile/skills", { skills });
      setMessage("Skills saved!");
    } catch (err) {
      const data = err.response?.data;
      setMessage(data?.errors ? Object.values(data.errors).join(", ") : data?.message || "Could not save");
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 500, margin: "30px auto", padding: "0 16px" }}>
        <h2>My Skills</h2>
        <form onSubmit={handleSave}>
          <input value={skills} onChange={(e) => setSkills(e.target.value)}
                 placeholder="e.g. Java, Spring Boot, MySQL"
                 style={{ width: "100%", padding: 8, marginBottom: 10 }} />
          <button type="submit">Save skills</button>
        </form>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
}