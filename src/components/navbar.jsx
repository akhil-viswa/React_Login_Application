import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">
        {/* Brand + Logo */}
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <img
            src="https://cdn-icons-png.flaticon.com/512/684/684908.png" // replace with your logo
            alt="Logo"
            className="navbar-logo me-2"
          />
          World Explorer
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item me-2">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item me-2">
              <Link className="nav-link" to="/User">Users</Link>
            </li>

            {/* Login / Sign Up buttons */}
            <li className="nav-item me-2">
              <Link className="btn btn-outline-light" to="/login">Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
