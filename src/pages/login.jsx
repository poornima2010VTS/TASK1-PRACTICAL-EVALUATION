import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS
import API from "../services/api";
import "../styles/login.css";

function Login() {
  const [data, setData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate(); // ✅ ADD THIS

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login/", data);

      localStorage.setItem("token", res.data.access);

      alert("Login successful! ✅");

      navigate("/dashboard"); // 🔥 THIS WAS MISSING

      setError("");
    } catch (err) {
      console.error(err);
      setError("Invalid username or password ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>

      <div className="login-box">
        <h2 className="login-title">💼 IT Company Portal</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            className="login-input"
            value={data.username}
            onChange={(e) =>
              setData({ ...data, username: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="login-input"
            value={data.password}
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
            required
          />

          <button className="login-button" type="submit">
            Login
          </button>

          {error && <p className="error-text">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default Login;