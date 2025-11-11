import React from "react";

const BookL = ({ BooksDetails, deletable, setBookId }) => {
  const { name, education, fee, id } = BooksDetails;
  return (
    <div>
      <div className="shadow-sm bg-white p-6 rounded-3xl">
        <div className="flex justify-between items-center px-16">
          <div>
            <h3 className="text-xl text-[#0F0F0F]">{name}</h3>
            <p className="text-lg text-[#0F0F0F99]">{education}</p>
          </div>
          <p className="text-lg text-[#0F0F0F99]">Appointment Fee : {fee}</p>
        </div>
        <hr className="mt-2 text-[#0F0F0F33]  btn-dash" />
        <div className="text-center mx-auto items-center justify-center ">
          {deletable && (
            <button
              onClick={() => setBookId(id)}
              className="text-[#FF0000] bg-[#FFFFFF] mt-6 text-lg btn w-3xl rounded-4xl border-1 border-red-400"
            >
              Book Appointment Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookL;
