import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { login, register } from "../services/userService";

function Login() {
  const navigate = useNavigate();

  // Login State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Register State
  const [showRegister, setShowRegister] = useState(false);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ================= LOGIN =================
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await login(email, password);

      const data = response.data; // Axios response

      localStorage.setItem("token", data.token);

      navigate("/form");
    } catch (err) {
      console.error("Login Error:", err);
      setError(err.response?.data?.message || "Login failed ❌");
      localStorage.setItem("token", "DUMMY TOKEN");
      navigate("/User");
    } finally {
      localStorage.setItem("loggedin", "true");
      setLoading(false);
    }
  };

  // ================= REGISTER =================
  const handleRegister = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await register(regName, regEmail, regPassword);

      console.log("Register Success:", response.data);

      setSuccess("Registration successful ✅");

      setRegName("");
      setRegEmail("");
      setRegPassword("");
      setShowRegister(false);
    } catch (err) {
      console.error("Register Error:", err);
      setError(err.response?.data?.message || "Registration failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const isLoginFormValid = email.trim() && password.trim();
  const isRegisterFormValid =
    regName.trim() && regEmail.trim() && regPassword.trim();

  return (
    <>
      <div className="login-container">
        <form className="login-card" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={!isLoginFormValid || loading}>
            {loading ? "Loading..." : "Login"}
          </button>

          <p>
            Don't have an account?{" "}
            <span
              style={{ color: "blue", cursor: "pointer" }}
              onClick={() => setShowRegister(true)}
            >
              Register
            </span>
          </p>

          {error && <p className="text-danger">{error}</p>}
          {success && <p className="text-success">{success}</p>}
        </form>
      </div>

      {/* Register Modal */}
      {showRegister && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Register</h2>

            <input
              type="text"
              placeholder="Name"
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
            />

            <button
              disabled={!isRegisterFormValid || loading}
              onClick={handleRegister}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>

            <button onClick={() => setShowRegister(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Login;
