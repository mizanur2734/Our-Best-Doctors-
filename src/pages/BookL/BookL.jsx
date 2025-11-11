import React from "react";

const BookL = ({ BooksDetails, deletable, setBookId }) => {
  const { name, education, fee, id } = BooksDetails;

  return (
    <div className="">
      <div className="shadow-sm bg-white p-4 sm:p-6 rounded-3xl">
        {/* Content */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-[#0F0F0F]">{name}</h3>
            <p className="text-sm sm:text-lg text-[#0F0F0F99]">{education}</p>
          </div>
          <p className="text-sm sm:text-lg text-[#0F0F0F99]">
            Appointment Fee: {fee}
          </p>
        </div>

        <hr className="mt-2 border-t border-[#0F0F0F33]" />

        {/* Button */}
        {deletable && (
          <div className="text-center mt-4">
            <button
              onClick={() => setBookId(id)}
              className="text-[#FF0000] bg-[#FFFFFF] w-full sm:w-auto px-4 sm:px-8 py-2 sm:py-3 mt-4 text-base sm:text-lg btn rounded-full border border-red-400"
            >
              Book Appointment Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookL;
