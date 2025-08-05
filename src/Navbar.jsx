import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkStyles = "text-lg font-semibold text-gray-700 hover:text-blue-600 transition";
  const activeLinkStyles = {
    color: 'blue',
    textDecoration: 'underline',
  };

  return (
    <nav className="bg-white shadow-md p-4 mb-8">
      <div className="container mx-auto flex justify-center items-center gap-8">
        <NavLink
          to="/"
          className={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
        >
          User List
        </NavLink>
        <NavLink
          to="/memo"
          className={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
        >
          Memo Practice
        </NavLink>
        <NavLink
          to="/timer"
          className={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
        >
          Timer
        </NavLink>
        <NavLink
          to="/cities"
          className={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
        >
          Selected Cities
        </NavLink>
        <NavLink
          to="/counter"
          className={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
        >
          Counter
        </NavLink>
        <NavLink
          to="/toDo"
          className={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
        >
          Todo List
        </NavLink>
      </div>
    </nav>
  );
}