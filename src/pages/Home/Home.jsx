import React from "react";
import Hero from "../../components/Hero/Hero";
import Books from "../Books/Books";
import { useLoaderData } from "react-router";
import Success from "../Success/Success";

const Home = () => {
  const data = useLoaderData();
  console.log(data);
  return (
    <div>
      <Hero></Hero>
      <Books data={data}></Books>
      <Success></Success>
    </div>
  );
};

export default Home;
