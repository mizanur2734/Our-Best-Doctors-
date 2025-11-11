import React, { useState } from "react";
import logoImg from "../../assets/logo.png";
import { NavLink } from "react-router";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = (
    <>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline m-2 text-base sm:text-[18px]" : "m-2 text-base sm:text-[18px]"
          }
          to="/"
          onClick={() => setIsOpen(false)}
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline m-2 text-base sm:text-[18px]" : "m-2 text-base sm:text-[18px]"
          }
          to="/booking"
          onClick={() => setIsOpen(false)}
        >
          My-Booking
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline m-2 text-base sm:text-[18px]" : "m-2 text-base sm:text-[18px]"
          }
          to="/blogs"
          onClick={() => setIsOpen(false)}
        >
          Blogs
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline m-2 text-base sm:text-[18px]" : "m-2 text-base sm:text-[18px]"
          }
          to="/contect"
          onClick={() => setIsOpen(false)}
        >
          Contact Us
        </NavLink>
      </li>
    </>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 px-4 md:px-8">
      <div className="flex justify-between items-center h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img className="h-10" src={logoImg} alt="Logo" />
          <h3 className="text-2xl font-semibold text-[#0F0F0F]">Phudu</h3>
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex gap-4">{links}</ul>

        {/* Emergency Button */}
        <a className="hidden lg:inline-block  text-white bg-[#176AE5] py-[10px] px-6 rounded-full">
          Emergency
        </a>

        {/* Mobile Hamburger */}
        <div className="lg:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden mt-2">
          <ul className="flex flex-col items-center bg-white shadow-md rounded-lg p-4 gap-2">
            {links}
            <a className="btn text-base text-white bg-[#176AE5] w-full text-center py-2 rounded-full">
              Emergency
            </a>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
