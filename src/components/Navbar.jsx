import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

function Navbar() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Body scroll lock when mobile menu opens
  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobileMenu]);

  return (
    <div className="fixed top-0 left-0 w-full bg-gray-700 z-50">
  <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 text-white">
        {/* Logo */}
        <Link to="/home">
          <img src={assets.logo} alt="logo" className="cursor-pointer" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          <li>
            <Link to="/home" className="hover:text-gray-400 transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-gray-400 transition">
              About
            </Link>
          </li>
          <li>
            <Link to="/projects" className="hover:text-gray-400 transition">
              Projects
            </Link>
          </li>
          <li>
            <Link to="/testimonials" className="hover:text-gray-400 transition">
              Testimonials
            </Link>
            </li>
           
        </ul>

        {/* Desktop Button */}
       <Link to="/signup">
  <button className=" cursor-pointer md:block bg-white text-black px-8 py-2 rounded-full">
    Signup
  </button>
</Link>

        {/* Hamburger Icon */}
        <img
          src={assets.menu_icon}
          onClick={() => setShowMobileMenu(true)}
          className="md:hidden w-7 cursor-pointer"
          alt="menu"
        />
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-white transition-all duration-300 ${
          showMobileMenu ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {/* Close Icon */}
        <div className="flex justify-end p-6">
          <img
            src={assets.cross_icon}
            onClick={() => setShowMobileMenu(false)}
            className="w-6 cursor-pointer"
            alt="close"
          />
        </div>

        {/* Mobile Links */}
        <ul className="flex flex-col items-center gap-8 mt-16 text-lg font-medium">
          <li>
            <Link
              to="/home"
              onClick={() => setShowMobileMenu(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              onClick={() => setShowMobileMenu(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/projects"
              onClick={() => setShowMobileMenu(false)}
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              to="/testimonials"
              onClick={() => setShowMobileMenu(false)}
            >
              Testimonials
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;