import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import Booking from "../pages/Booking/Booking";
import Blogs from "../pages/Blogs/Blogs";
import BooksDetails from "../pages/BooksDetails/BooksDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Hello</div>,
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch("/bookData.json"),
        path: "/",
        Component: Home,
        hydrateFallbackElement: <p>Loading, please with... </p>,
      },
      {
        path: "/booking",
        loader: () => fetch("/bookData.json"),
        Component: Booking,
      },
      {
        path: "/blogs",
        Component: Blogs,
      },
      {
        path: "/bookDetails/:id",
        Component: BooksDetails,
        loader: () => fetch("/bookData.json"),
      },
    ],
  },
]);
