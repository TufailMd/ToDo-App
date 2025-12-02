import { useState } from "react";
import { FaListCheck } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

function Header() {
  const navItem = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Features", path: "/features" },
    { name: "Contact", path: "/contact" },
  ];


  const [open, setOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `transition-colors duration-200 block py-2
     hover:text-green-700 ${isActive ? "text-green-800 font-semibold" : "text-gray-700"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 shadow-sm z-50">
      <div className="max-w-8xl mx-auto flex justify-between items-center px-4  py-3">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-3xl font-bold text-green-700 hover:text-green-800"
        >
          <FaListCheck />
          <span className="text-2xl">Gud ToDo</span>
        </NavLink>

        {/* Hamburger (Mobile) */}
        <button
          className="md:hidden text-3xl text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10 text-lg">
          {navItem.map((item) => (
            <NavLink key={item.name} to={item.path} className={linkClasses}>
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`md:hidden bg-white border-t border-gray-200 shadow-sm transition-all duration-300 overflow-hidden
        ${open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="flex flex-col gap-3 px-4 py-4">
          {navItem.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className={linkClasses}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Header;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\component\Header.jsx