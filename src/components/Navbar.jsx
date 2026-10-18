import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle = { marginRight: 16, color: "white", textDecoration: "none" };

  return (
    <div style={{ background: "#1f2937", padding: "12px 24px", display: "flex",
                  justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <Link to="/" style={{ ...linkStyle, fontWeight: "bold" }}>Smart Hiring</Link>

        {user?.role === "CANDIDATE" && (
          <>
            <Link to="/my-applications" style={linkStyle}>My Applications</Link>
            <Link to="/profile" style={linkStyle}>My Skills</Link>
          </>
        )}

        {user?.role === "RECRUITER" && (
          <>
            <Link to="/my-jobs" style={linkStyle}>My Jobs</Link>
            <Link to="/post-job" style={linkStyle}>Post Job</Link>
          </>
        )}
      </div>

      <div style={{ color: "white" }}>
        {user?.name} ({user?.role})
        <button onClick={handleLogout} style={{ marginLeft: 16 }}>Logout</button>
      </div>
    </div>
  );
}