import React from "react";
import Navbar from "../../components/Header/Navbar";
import { Link } from "react-router";
import { GrAddCircle } from "react-icons/gr";
const ErrorPage = () => {
  return (
    <div className="">
      <Navbar></Navbar>
      <div className="text-center mt-8 shadow-sm p-6 rounded-3xl md:px-12 px-4">
        <h1 className="text-5xl font-bold text-red-300">Something went to wrong</h1>
        <p className="text-lg mt-2">
          No Doctor Found with this registration No-
        </p>
        <div className="flex items-center justify-center gap-1 text-xl mt-2">
          <GrAddCircle />
          <h4>BD-dvfdgvgfgfdgv</h4>
        </div>

        <Link to="/">
          <button className="btn btn-primary mt-3">View All Doctors</button>
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
