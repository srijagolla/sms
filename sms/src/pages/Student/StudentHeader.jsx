import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const StudentHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const studentUser = {
    name: "Rahul Kumar",
  };

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  const generateBreadcrumbs = () => {
    const pathnames = location.pathname.split("/").filter((x) => x);

    return (
      <nav className="student-breadcrumbs">
        <Link to="/student">Dashboard</Link>
        {pathnames.slice(1).map((value, index) => {
          const to = `/${pathnames.slice(0, index + 2).join("/")}`;
          return (
            <span key={index}>
              {" / "}
              <Link to={to}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </Link>
            </span>
          );
        })}
      </nav>
    );
  };

  return (
    <header className="student-header">
      <div className="student-header-left">
        <h2>Student Panel</h2>
        {generateBreadcrumbs()}
      </div>

      <div className="student-header-right">
        <span className="student-name">
          Welcome, {studentUser.name}
        </span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
};

export default StudentHeader;