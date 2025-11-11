import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { getStoredCard, removeSingleCard } from "../utility/addToCard";
import BookL from "../BookL/BookL";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const Booking = () => {
  const [bookList, setBookList] = useState([]);
  const [bookId, setBookId] = useState(null);
  const [hideDiv, setHideDive] = useState(true);
  const data = useLoaderData();

  useEffect(() => {
    const handleDelete = () => {
      removeSingleCard(bookId);
    };
    if (bookId !== null) {
      handleDelete();
    }
    const storedBookData = getStoredCard();
    const ConvertedStoredBooks = storedBookData.map((id) => parseInt(id));
    const myBookingList = data.filter((book) =>
      ConvertedStoredBooks.includes(book.id)
    );
    setBookList(myBookingList);
  }, [data, bookId]);

  useEffect(() => {
    setHideDive(bookList.length !== 0);
  }, [bookList]);

  const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "red", "pink"];

  const getPath = (x, y, width, height) => {
    return `M${x},${y + height}C${x + width / 3},${y + height} ${
      x + width / 2
    },${y + height / 3}
        ${x + width / 2}, ${y}
        C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${
      y + height
    } ${x + width}, ${y + height}
        Z`;
  };

  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
    return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
  };

  return (
    <div className="md:px-12 mt-6">
      {hideDiv ? (
        <>
          <div className="border-2 rounded-3xl w-full p-4 sm:p-8 bg-white shadow-md">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bookList}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  tickLine={false}
                  axisLine={{ stroke: "#e5e7eb" }}
                  domain={[0, 1000]}
                />
                <Bar dataKey="fee" shape={<TriangleBar />} label={{ position: "top" }}>
                  {bookList.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-center space-y-2 mt-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#0F0F0F]">
              My Today Appointments
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#0F0F0F]">
              Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
            </p>
          </div>
        </>
      ) : (
        <div className="text-center mt-12 space-y-4 px-4">
          <h1 className="text-2xl sm:text-4xl font-semibold">
            You have not Booked any appointment yet
          </h1>
          <p className="text-sm sm:text-lg">
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
          </p>
          <Link to="/">
            <button className="btn btn-primary mt-4 px-4 py-2 sm:px-6 sm:py-3">
              Back to Appointment
            </button>
          </Link>
        </div>
      )}

      {/* Booking Cards */}
      <div className="mt-6 space-y-4">
        {bookList.map((b) => (
          <BookL
            key={b.id}
            BooksDetails={b}
            deletable={true}
            setBookId={setBookId}
            tostMassage
          />
        ))}
      </div>
    </div>
  );
};

export default Booking;
