import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user, logout } = useAuth();
  return (
    <div style={{ padding: 40 }}>
      <h1>Smart Hiring Platform</h1>
      <p>Logged in as <b>{user.name}</b> ({user.role})</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}