import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = ({ user, onLogout }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Fake notification fetch (replace with API call)
    setNotifications([
      { id: 1, message: "New student registered" },
      { id: 2, message: "Schedule updated" },
    ]);
  }, []);

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">College Portal</h2>
      </div>

      <div className="navbar-center">
        <input type="text" placeholder="Search..." className="search-bar" />
      </div>

      <div className="navbar-right">
        <div className="notification">
          🔔
          <span className="badge">{notifications.length}</span>
        </div>

        <div
          className="profile-section"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <img
            src={user?.avatar || "https://via.placeholder.com/40"}
            alt="profile"
            className="avatar"
          />
          <span>{user?.name || "User"}</span>
        </div>

        {dropdownOpen && (
          <div className="dropdown-menu">
            <Link
              to={`/${user?.role}/profile`}
              className={isActive(`/${user?.role}/profile`) ? "active" : ""}
            >
              My Profile
            </Link>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;