import React, { Suspense, useEffect, useState } from "react";
import Book from "../Book/Book";

const Books = ({ data }) => {
  const [displayCard, setDisplayCard] = useState([]);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    if (showAll) {
      setDisplayCard(data);
    } else {
      setDisplayCard(data.slice(0, 6));
    }
  }, [data, showAll]);
  return (
    <div>
      <div className="text-center py-12">
        <h2 className="text-[40px]">Our Best Doctors</h2>
        <p className="text-lg">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a <br />
          routine checkup or urgent consultation, book appointments in minutes
          and receive quality care you can trust.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:px-12">
        <Suspense fallback={<span>Loading...</span>}>
          {displayCard.map((singleBook) => (
            <Book key={singleBook.id} singleBook={singleBook}></Book>
          ))}
        </Suspense>
      </div>
      <button
        onClick={() => {
          setShowAll(!showAll);
          if (showAll) window.scrollTo(0, 0);
        }}
        className="mt-6 btn p-6 rounded-4xl text-lg text-[#FFFFFF] bg-[#176AE5] flex mx-auto justify-center text-center"
      >
        {showAll ? "View Less" : "View All Doctors"}
      </button>
    </div>
  );
};

export default Books;
