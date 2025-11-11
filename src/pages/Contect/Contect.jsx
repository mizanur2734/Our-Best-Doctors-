import React from "react";
import { Link } from "react-router";
import Navbar from "../../components/Header/Navbar";

const Contect = () => {
  return (
    <div>
      <div className="text-center mt-8">
        <h1 className="text-5xl font-bold text-red-300">
          404 - Page Not Found
        </h1>
        <h3 className="text-2xl mt-2">
          Oops! The pages you`re looking doesn`t exist.
        </h3>
        <Link to="/">
          <button className="btn btn-primary mt-2">Go Back Home</button>
        </Link>
      </div>
    </div>
  );
};

export default Contect;
