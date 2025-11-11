import React from "react";
import logoImg from "../../assets/logo.png";
import { Links, NavLink } from "react-router";
const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline m-2 text-[18px]" : "m-2 text-[18px]"
          }
          to="/"
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline m-2 text-[18px]" : "m-2 text-[18px]"
          }
          to="/booking"
        >
          My-Booking
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline m-2 text-[18px]" : "m-2 text-[18px]"
          }
          to="/blogs"
        >
          Blogs
        </NavLink>
      </li>

      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline m-2 text-[18px]" : "m-2 text-[18px]"
          }
          to="/contect"
        >
          Contact Us
        </NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar p-0  mx-auto px-8 md:px-12 lg:px-24">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} className="lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="text-xl flex items-center gap-4">
          <img className="h-10" src={logoImg} alt="" />
          <h3 className="text-2xl font-semibold text-[#0F0F0F]">Phudu</h3>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <a className="btn text-xl text-[#FFFFFF] p-6 bg-[#176AE5] rounded-4xl">
          Emergency
        </a>
      </div>
    </div>
  );
};

export default Navbar;
