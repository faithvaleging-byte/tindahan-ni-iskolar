import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          🏪 Tindahan ni Iskolar
        </Link>
      </div>

      <div className="nav-right">
        <Link to="/">Home</Link>

        {token && (
          <>
            <Link to="/create">Create</Link>
            <Link to="/my-posts">My Posts</Link>
          </>
        )}

        {!token ? (
          <>
            <Link to="/login" className="nav-btn">Login</Link>
            <Link to="/register" className="nav-btn register">Register</Link>
          </>
        ) : (
          <button onClick={logout} className="logout-btn">
            🚪 Logout
          </button>
        )}
      </div>
    </nav>
  );
}
