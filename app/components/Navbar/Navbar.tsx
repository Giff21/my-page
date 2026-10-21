import React from "react";
import "./Navbar.css";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar" role="navigation">
      <div className="navbar-left"></div>

      <div className="navbar-center">
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/CV">CV</a>
          </li>
        </ul>
      </div>

      <div className="navbar-right"></div>
    </nav>
  );
};

export default Navbar;
