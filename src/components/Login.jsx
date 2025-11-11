import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const matchedUser = users.find(
      (u) => u.email === email && u.password === password
    );

    // ✅ If a user matches — login success
    if (matchedUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
      alert("Login successful!");
      navigate("/account");
    } 
    // ❌ If no users exist at all → redirect to Register page
    else if (users.length === 0) {
      alert("No users found. Please register first!");
      navigate("/register");
    } 
    // ⚠️ If email doesn't match → also redirect to Register
    else {
      alert("User not found. Please register first!");
      navigate("/register");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-75">
      <div className="card p-4 shadow-sm col-md-6 col-lg-5 col-11">
        <h3 className="text-center text-success mb-3">User Login</h3>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-success w-100 mt-2">Login</button>
        </form>

        <p className="text-center mt-3 mb-0">
          Don’t have an account?{" "}
          <a href="/register" className="text-decoration-none text-primary">
            Register here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
