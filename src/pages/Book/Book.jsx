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
   <div className="w-full sm:w-auto">
  <div className="card bg-base-100 shadow-sm p-4 md:p-6 rounded-xl">
    {/* Image */}
    <figure>
      <img
        className="w-full h-48 sm:h-52 md:h-56 lg:h-60 object-cover rounded-2xl"
        src={image}
        alt={name}
      />
    </figure>

    {/* Card Body */}
    <div className="card-body p-0 mt-4">
      {/* Badges */}
      <div className="flex flex-wrap gap-2 py-2">
        <h5 className="bg-[#09982F1A] text-[#09982F] px-3 py-1 rounded-full text-sm sm:text-base">
          {availability_badge}
        </h5>
        <h5 className="bg-[#176AE51A] text-[#176AE5] px-3 py-1 rounded-full text-sm sm:text-base">
          {experience}
        </h5>
      </div>

      {/* Name & Education */}
      <h2 className="card-title text-[#0F0F0F] text-xl sm:text-2xl">{name}</h2>
      <p className="text-[#0F0F0F99] text-sm sm:text-lg">{education}</p>

      <hr className="text-[#0F0F0F33] my-2" />

      {/* Registration Number */}
      <p className="text-[#0F0F0FB3] text-xs sm:text-sm">
        ® Reg No: BD{registration_number}
      </p>

      {/* Button */}
      <div className="card-actions mt-4">
        <Link to={`/bookDetails/${id}`} className="w-full sm:w-auto">
          <button className="btn w-full sm:w-auto bg-[#FFFFFF] border border-[#176AE5] text-[#176AE5] rounded-full text-sm sm:text-xl py-2 sm:py-3">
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
