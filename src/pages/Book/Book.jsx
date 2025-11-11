import React from "react";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  const {
    availability_badge,
    experience,
    name,
    education,
    registration_number,
    image,
    id,
  } = singleBook;
  return (
    <div className="">
      <div className="card bg-base-100 shadow-sm p-6">
        <figure>
          <img
            className="h-[200px] bg-cover rounded-2xl"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body p-0">
          <div className="flex gap-4 py-3 ">
            <h5 className="bg-[#09982F1A] text-[#09982F] px-4 py-2 rounded-4xl">
              {availability_badge}
            </h5>
            <h5 className="bg-[#176AE51A] text-[#09982F] px-4 py-2 rounded-4xl">
              {experience}
            </h5>
          </div>
          <h2 className="card-title text-[#0F0F0F] text-2xl">{name}</h2>
          <p className="text-[#0F0F0F99] text-lg">{education}</p>
          <hr className="text-[#0F0F0F33] btn-dash" />
          <p className="text-[#0F0F0FB3] text-sm">
            ® Reg No: BD{registration_number}
          </p>
          <div className="card-actions">
            <Link to={`/bookDetails/${id}`}>
              <button className="btn btn-wide bg-[#FFFFFF] border-1 border-[#176AE5] text-[#176AE5] rounded-4xl text-xl">
                View Details
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Book;
