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
            ? "underline  m-2 text-[18px] text-[#0F0F0FB3]"
            : "m-2 text-[18px] text-[#0F0F0FB3]"
        }
        to="/"
      >
        Home
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive
            ? "underline m-2 text-[18px] text-[#0F0F0FB3]"
            : "m-2 text-[18px] text-[#0F0F0FB3]"
        }
        to="/booking"
      >
        My-Booking
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive
            ? "underline m-2 text-[18px] text-[#0F0F0FB3]"
            : "m-2 text-[18px] text-[#0F0F0FB3]"
        }
        to="/blogs"
      >
        Blogs
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive
            ? "underline m-2 text-[18px] text-[#0F0F0FB3]"
            : "m-2 text-[18px] text-[#0F0F0FB3]"
        }
        to="/contect"
      >
        Contact Us
      </NavLink>
    </>
  );
  return (
    <footer className="footer footer-horizontal footer-center  text-primary-content bg-[#FFFFFF] ">
      <div className="flex mt-12">
        <img className="h-10" src={logoImg} alt="" />
        <h3 className="text-2xl font-semibold text-[#0F0F0F]">Phudu</h3>
      </div>
      <div className="flex">{links}</div>
      <hr className="bg-[#0F0F0F33] w-4xl" />
      <nav>
        <div className="grid grid-flow-col gap-4 mb-10">
          <a
            className="bg-blue-400 rounded-full border-none"
            href="https://www.facebook.com/"
            target="_blank"
          >
            <CiFacebook size={30} />
          </a>
          <a
            className="bg-black rounded-full"
            href="https://x.com/"
            target="_blank"
          >
            <FaXTwitter size={30} />
          </a>
          <a
            className="text-blue-300 rounded-full "
            href="https://www.instagram.com/"
            target="_blank"
          >
            <FaInstagram size={30} />
          </a>
          <a
            className="text-red-300 "
            href="https://www.youtube.com/"
            target="_blank"
          >
            <CiYoutube className="border-4 rounded-2xl" size={30} />
          </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
