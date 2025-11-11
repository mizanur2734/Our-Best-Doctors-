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
  Tooltip,
} from "recharts";
const Booking = () => {
  const [bookList, setBookList] = useState([]);
  const [bookId, setBookId] = useState(null);
  const [hideDiv, setHideDive] = useState(true);
  const data = useLoaderData();
  console.log(hideDiv);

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
  console.log(bookList);

  // barchart
  useEffect(() => {
    if (bookList.length === 0) {
      setHideDive(false);
    } else {
      setHideDive(true);
    }
  }, [bookList]);
  console.log(bookList.length);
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
  console.log(bookList);
  return (
    <div>
      <div>
        {hideDiv ? (
          <div>
            <div className="px-8 mx-auto border-2 rounded-3xl mt-4 w-[80%] flex  inset-shadow-sm p-12 border-[#14141428]">
              <BarChart width={1900} height={500} data={bookList}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  tickLine={false}
                  axisLine={{ stroke: "#e5e7eb" }}
                  domain={[0, 1000]}
                />

                <Bar
                  dataKey="fee"
                  fill="#8884d8"
                  shape={<TriangleBar />}
                  label={{ position: "top" }}
                >
                  {bookList.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % 20]} />
                  ))}
                </Bar>
              </BarChart>
            </div>
            <div className="space-y-4">
              <h2 className="text-center text-3xl text-[#0F0F0F]">
                My Today Appointments
              </h2>
              <h5 className="text-center text-[#0F0F0F] text-lg">
                Our platform connects you with verified, experienced doctors
                across various specialties — all at your convenience.
              </h5>
            </div>
          </div>
        ) : (
          <div className="text-center mt-12 space-y-3">
            <h1 className="text-5xl ">
              You have not Booked any appointment yet
            </h1>
            <p className="text-xl">
              Our platform you with verified experience doctors across various
              specialties -all at your convenience
            </p>
            <Link to="/">
              <button className="btn btn-primary">Back an Appointment</button>
            </Link>
          </div>
        )}
        {bookList.map((b) => (
          <BookL
            key={b.id}
            BooksDetails={b}
            deletable={true}
            setBookId={setBookId}
            tostMassage
          ></BookL>
        ))}
      </div>
    </div>
  );
};

export default Booking;
