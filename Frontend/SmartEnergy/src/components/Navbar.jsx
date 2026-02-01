import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{
      background: "#1f2937",
      padding: "12px 20px",
      color: "white",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <div>
        <Link to="/dashboard" style={{ color: "white", marginRight: 15 }}>Dashboard</Link>
        <Link to="/devices" style={{ color: "white", marginRight: 15 }}>Devices</Link>
        <Link to="/alerts" style={{ color: "white" }}>Alerts</Link>
      </div>
      <button onClick={logout} style={{ background: "#ef4444" }}>Logout</button>
    </div>
  );
}
