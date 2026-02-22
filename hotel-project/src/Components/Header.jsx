import React, { useState } from "react";
// import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-950 text-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-orange-500 cursor-pointer">
          HOTELIER
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-lg">
          <a href="/">About</a>
          <a href="/About">About</a>
          {/* <Link to="/" className="hover:text-orange-500 transition">Home</Link>
          <Link to="/" className="hover:text-orange-500 transition">About</Link>
          <Link to="/" className="hover:text-orange-500 transition">Services</Link>
          <Link to="/" className="hover:text-orange-500 transition">Rooms</Link>
          <Link to="/" className="hover:text-orange-500 transition">Pages</Link>
          <Link to="/" className="hover:text-orange-500 transition">Contact</Link> */}

          <button className="bg-orange-500 px-5 py-2 rounded-lg hover:bg-orange-600 transition">
            Premium Version
          </button>
        </div>

        {/* Mobile Icon */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-900 px-6 py-6 space-y-4 text-lg">
          {/* <Link to="/" className="block hover:text-orange-500">Home</Link>
          <Link to="/" className="block hover:text-orange-500">About</Link>
          <Link to="/" className="block hover:text-orange-500">Services</Link>
          <Link to="/" className="block hover:text-orange-500">Rooms</Link>
          <Link to="/" className="block hover:text-orange-500">Pages</Link>
          <Link to="/" className="block hover:text-orange-500">Contact</Link> */}

          <button className="w-full bg-orange-500 py-2 rounded-lg hover:bg-orange-600 transition">
            Premium Version
          </button>
        </div>
      )}
    </nav>
  );
}

export default Header;
