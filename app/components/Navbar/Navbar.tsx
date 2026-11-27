import React from "react";
import "./Navbar.css";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar" role="navigation">
      <div className="navbar-left">
        <p className="testLeft">test left</p>
      </div>

      <div className="navbar-center">
        <ul className="navbar-links">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/CV">CV</a>
          </li>
          <li>
            <a href="/ToDo">To Do</a>
          </li>
          <li>
            <a href="/Blog">Blog</a>
          </li>
          <li>
            <a href="/War-Thunder">War Thunder</a>
          </li>
        </ul>
      </div>

      <div className="navbar-right">
        <a href="/login">Login</a>
      </div>
    </nav>
  );
};

export default Navbar;
