import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🔍 PAGE LOAD
  console.log("Login page loaded");

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Login attempt");
    console.log("Email:", email);
    console.log("Password length:", password.length);

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", res);

      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      console.log("Token saved:", res.token);
      console.log("User saved:", res.user);

      alert("Login successful!");
      navigate("/");
    } catch (err) {
      console.error("❌ LOGIN ERROR FULL:", err);

      alert(
        err.message ||
          "Login failed. Check console (F12 → Console & Network)"
      );
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleLogin}>
        <h2>User Login</h2>

        <input
          type="email"
          placeholder="MSU Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}
