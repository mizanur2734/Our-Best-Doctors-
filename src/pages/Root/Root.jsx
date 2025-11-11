import React from "react";
import Navbar from "../../components/Header/Navbar";
import { Outlet } from "react-router";
import Footer from "../../components/Footer/Footer";
import { ToastContainer } from "react-toastify";

const Root = () => {
  return (
    <div className="bg-gray-100">
      <Navbar></Navbar>
      <div className="min-h-[calc(100vh-120px)]">
        <div className="max-w-screen-xl mx-auto px-8 md:px-12 lg:px-8 py-12">
          <Outlet></Outlet>
        </div>
      </div>
      <Footer></Footer>
      <ToastContainer />
    </div>
  );
};

export default Root;
