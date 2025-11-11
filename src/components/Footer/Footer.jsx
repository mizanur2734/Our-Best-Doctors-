import React from "react";
import logoImg from "../../assets/logo.png";
import { NavLink } from "react-router";
import { CiFacebook } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { CiYoutube } from "react-icons/ci";

const Footer = () => {
  const links = (
    <>
      <NavLink
        className={({ isActive }) =>
          isActive
            ? "underline m-1 sm:m-2 text-sm sm:text-[18px] text-[#0F0F0FB3]"
            : "m-1 sm:m-2 text-sm sm:text-[18px] text-[#0F0F0FB3]"
        }
        to="/"
      >
        Home
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive
            ? "underline m-1 sm:m-2 text-sm sm:text-[18px] text-[#0F0F0FB3]"
            : "m-1 sm:m-2 text-sm sm:text-[18px] text-[#0F0F0FB3]"
        }
        to="/booking"
      >
        My-Booking
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive
            ? "underline m-1 sm:m-2 text-sm sm:text-[18px] text-[#0F0F0FB3]"
            : "m-1 sm:m-2 text-sm sm:text-[18px] text-[#0F0F0FB3]"
        }
        to="/blogs"
      >
        Blogs
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive
            ? "underline m-1 sm:m-2 text-sm sm:text-[18px] text-[#0F0F0FB3]"
            : "m-1 sm:m-2 text-sm sm:text-[18px] text-[#0F0F0FB3]"
        }
        to="/contect"
      >
        Contact Us
      </NavLink>
    </>
  );

  return (
    <footer className="bg-[#FFFFFF] text-primary-content py-8 px-4 sm:px-12">
      {/* Logo */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
        <img className="h-10" src={logoImg} alt="Logo" />
        <h3 className="text-2xl font-semibold text-[#0F0F0F]">Phudu</h3>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-col sm:flex-row justify-center items-center mt-4 gap-2 sm:gap-4">
        {links}
      </div>

      {/* Divider */}
      <hr className="bg-[#0F0F0F33] my-4 w-full" />

      {/* Social Icons */}
      <nav>
        <div className="flex justify-center flex-wrap gap-4">
          <a
            className="bg-blue-400 rounded-full p-2"
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <CiFacebook size={30} />
          </a>
          <a
            className="bg-black rounded-full p-2"
            href="https://x.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaXTwitter size={30} />
          </a>
          <a
            className="bg-pink-400 rounded-full p-2"
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={30} />
          </a>
          <a
            className="bg-red-400 rounded-full p-2"
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <CiYoutube size={30} />
          </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
