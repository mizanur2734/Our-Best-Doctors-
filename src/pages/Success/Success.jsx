import React from "react";
import doctorImg from "../../assets/success-doctor.png";
import reviewImg from "../../assets/success-review.png";
import patientsImg from "../../assets/success-patients.png";
import staffsImg from "../../assets/success-staffs.png";
import CountUp from "react-countup";
const Success = () => {
  return (
    <div className="px-12">
      <div className="text-center mt-16">
        <h2 className="text-[#0F0F0F] text-4xl">
          We Provide Best Medical Services
        </h2>
        <p className="text-[#0F0F0F] text-lg py-2">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.{" "}
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="shadow bg-white rounded-xl p-6">
          <img className="w-[50px] ml-2" src={doctorImg} alt="" />
          <h2 className="text-6xl text-[#0F0F0F] mt-2">
            <CountUp end={199} enableScrollSpy scrollSpyDelay={1} />+
          </h2>
          <p className="text-lg ml-2 mt-1 text-[#0F0F0F99]">Total Doctors</p>
        </div>
        <div className="shadow bg-white rounded-xl p-6">
          <img className="w-[50px] ml-2" src={reviewImg} alt="" />
          <h2 className="text-6xl text-[#0F0F0F] mt-2">
            <CountUp end={467} enableScrollSpy scrollSpyDelay={1} />+
          </h2>
          <p className="text-lg mt-1 text-[#0F0F0F99]">Total Reviews</p>
        </div>
        <div className="shadow bg-white rounded-xl p-6">
          <img className="w-[50px] ml-2" src={patientsImg} alt="" />
          <h2 className="text-6xl text-[#0F0F0F] mt-2">
            <CountUp end={1900} enableScrollSpy scrollSpyDelay={1} />+
          </h2>
          <p className="text-lg ml-2 mt-1 text-[#0F0F0F99]">Patients</p>
        </div>
        <div className="shadow bg-white rounded-xl p-6">
          <img className="w-[50px] ml-2" src={staffsImg} alt="" />
          <h2 className="text-6xl text-[#0F0F0F] mt-2">
            <CountUp end={300} enableScrollSpy scrollSpyDelay={1} />+
          </h2>
          <p className="text-lg mt-1 text-[#0F0F0F99]">Total Stuffs</p>
        </div>
      </div>
    </div>
  );
};

export default Success;
