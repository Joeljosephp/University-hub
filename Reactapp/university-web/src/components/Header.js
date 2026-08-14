import React from "react";
import "./Header.css";


function Header() {
  return (
    <header className="app-header">
      <div className="logo">
        <span className="logo-icon">🎓</span>

        <div>
          <h1>University Hub</h1>
          <p className="tagline">Student Management Portal</p>
        </div>
      </div>

      

      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="/courses">Courses</a>
      </nav>
    </header>
  );
}

export default Header;