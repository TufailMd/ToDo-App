import React from "react";
import { FaListCheck } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

function Nav() {
  const linkClasses = ({ isActive }) =>
    `transition-colors duration-200 hover:text-green-700 ${
      isActive ? "text-green-800 font-bold" : "text-gray-700"
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* Logo */}
      <NavLink to="/" className="text-4xl text-green-700 hover:text-green-800">
        <FaListCheck />
      </NavLink>

      {/* Navigation Links */}
      <div className="flex items-center gap-8 text-lg">
        <NavLink to="/" className={linkClasses}>
          Home
        </NavLink>

        <NavLink to="/AddTask" className={linkClasses}>
          + New Task
        </NavLink>

        <NavLink to="/ViewTask" className={linkClasses}>
          All Tasks
        </NavLink>

        <NavLink to="/EditTask" className={linkClasses}>
          Edit Tasks
        </NavLink>

        <NavLink to="/DeleteTask" className={linkClasses}>
          Delete Tasks
        </NavLink>

        <a
          href="https://github.com/TruCoderJr/Todo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-700 hover:text-green-700 transition-colors duration-200"
        >
          Code
        </a>
      </div>
    </nav>
  );
}

export default Nav;
