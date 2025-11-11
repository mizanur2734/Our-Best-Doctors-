import React from "react";
import bannerImg from "../../assets/banner-img-1.png";
import doctorImg from "../../assets/doctor.jpg";

const Hero = () => {
  return (
    <div className="bg-[#FFFFFF] p-6 md:p-12 rounded-xl">
      {/* Text Section */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Dependable Care, Backed by Trusted <br /> Professionals.
        </h1>
        <p className="text-base sm:text-lg text-[#0F0F0F] py-4">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a <br />
          routine checkup or urgent consultation, book appointments in minutes
          and receive quality care you can trust.
        </p>
      </div>

      {/* Search Section */}
      <div className="flex flex-col sm:flex-row justify-center items-center py-4 gap-2">
        <input
          className="bg-white border border-gray-300 shadow w-full sm:w-2/4 h-12 px-4 rounded-2xl focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Search any doctor..."
        />
        <button className="w-full sm:w-auto btn md:text-lg text-[#FFFFFF] bg-[#176AE5] rounded-3xl py-4 md:py-6 px-6">
          Search Now
        </button>
      </div>

      {/* Image Section */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-6">
        <img className="w-full md:w-[420px] md:h-[250px] object-cover rounded-xl" src={bannerImg} alt="Banner" />
        <img className="w-full md:w-[420px] md:h-[250px] object-cover rounded-xl" src={doctorImg} alt="Doctor" />
      </div>
    </div>
  );
};

export default Hero;
