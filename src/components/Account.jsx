import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Account() {
  const [user, setUser] = useState({});
  const [editData, setEditData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Load user data when page loads
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      navigate("/");
    } else {
      setUser(loggedInUser);
      setEditData(loggedInUser);
    }
  }, [navigate]);

  // Handle input changes
  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // Save profile updates
  const handleSave = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.email === user.email ? editData : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(editData));
    setUser(editData);
    setIsEditing(false);
    setMessage("✅ Profile updated successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  // Cancel editing (revert changes)
  const handleCancel = () => {
    setEditData(user); // revert to original user data
    setIsEditing(false);
  };

  // Logout with confirmation
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      localStorage.removeItem("loggedInUser");
      navigate("/");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-75">
      <div className="card shadow-lg p-4 col-md-7 col-lg-5 col-11 border-0">
        {/* Profile Header */}
        <div className="text-center mb-4">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto"
            style={{ width: "80px", height: "80px", fontSize: "32px" }}
          >
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <h4 className="mt-3 fw-bold text-dark">{user.name}</h4>
          <p className="text-muted small mb-1">{user.email}</p>
          <hr />
        </div>

        {/* Success Message */}
        {message && (
          <div className="alert alert-success text-center py-2">{message}</div>
        )}

        {/* Profile Fields */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            name="name"
            className="form-control form-control-sm"
            value={editData.name || ""}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            type="email"
            name="email"
            className="form-control form-control-sm"
            value={editData.email || ""}
            disabled
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <input
            type="password"
            name="password"
            className="form-control form-control-sm"
            value={editData.password || ""}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        {/* Action Buttons */}
        {!isEditing ? (
          <button
            className="btn btn-success w-100 mt-2"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </button>
        ) : (
          <div className="d-flex justify-content-between mt-3">
            <button className="btn btn-primary w-50 me-2" onClick={handleSave}>
              Save Changes
            </button>
            <button className="btn btn-secondary w-50" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        )}

        {/* Logout */}
        <button
          className="btn btn-outline-danger w-100 mt-3"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Account;
