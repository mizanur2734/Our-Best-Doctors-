import React from "react";
import bannerImg from "../../assets/banner-img-1.png";
import doctorImg from "../../assets/doctor.jpg";

const Hero = () => {
  return (
    <div className="bg-[#FFFFFF]  p-12 rounded-xl">
      <div className="text-center">
        <h1 className="text-5xl font-bold">
          Dependable Care, Backed by Trusted <br /> Professionals.
        </h1>
        <p className="text-lg text-[#0F0F0F] py-4">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a <br />
          routine checkup or urgent consultation, book appointments in minutes
          and receive quality care you can trust.
        </p>
      </div>
      <div className="text-center py-4 space-x-2">
        <input
          className="bg-white border border-gray-300 shadow w-2/4 h-12 px-4 mb-3 focus:outline-none focus:shadow-outline md:mr-2 md:mb-0 rounded-2xl"
          type="text"
          placeholder="Search any doctor..."
        />
        <button className="btn text-lg text-[#FFFFFF] bg-[#176AE5] rounded-3xl p-6">
          Search Now
        </button>
      </div>
      <div className="flex justify-center gap-4">
        <img className="w-[420px] bg-cover" src={bannerImg} alt="" />
        <img className="w-[420px] bg-cover rounded-xl" src={doctorImg} alt="" />
      </div>
    </div>
  );
};

export default Hero;
