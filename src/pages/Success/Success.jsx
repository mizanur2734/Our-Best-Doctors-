import React from "react";
import doctorImg from "../../assets/success-doctor.png";
import reviewImg from "../../assets/success-review.png";
import patientsImg from "../../assets/success-patients.png";
import staffsImg from "../../assets/success-staffs.png";
import CountUp from "react-countup";

const Success = () => {
  return (
    <div className="md:px-12">
      {/* Header */}
      <div className="text-center mt-12 sm:mt-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#0F0F0F] font-bold">
          We Provide Best Medical Services
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-[#0F0F0F] py-2 max-w-xl mx-auto">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="shadow bg-white rounded-xl p-4 sm:p-6 flex flex-col items-center text-center">
          <img className="w-12 sm:w-14 mb-2" src={doctorImg} alt="Doctors" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#0F0F0F] mt-2">
            <CountUp end={199} enableScrollSpy scrollSpyDelay={1} />+
          </h2>
          <p className="text-sm sm:text-lg text-[#0F0F0F99] mt-1">Total Doctors</p>
        </div>

        <div className="shadow bg-white rounded-xl p-4 sm:p-6 flex flex-col items-center text-center">
          <img className="w-12 sm:w-14 mb-2" src={reviewImg} alt="Reviews" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#0F0F0F] mt-2">
            <CountUp end={467} enableScrollSpy scrollSpyDelay={1} />+
          </h2>
          <p className="text-sm sm:text-lg text-[#0F0F0F99] mt-1">Total Reviews</p>
        </div>

        <div className="shadow bg-white rounded-xl p-4 sm:p-6 flex flex-col items-center text-center">
          <img className="w-12 sm:w-14 mb-2" src={patientsImg} alt="Patients" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#0F0F0F] mt-2">
            <CountUp end={1900} enableScrollSpy scrollSpyDelay={1} />+
          </h2>
          <p className="text-sm sm:text-lg text-[#0F0F0F99] mt-1">Patients</p>
        </div>

        <div className="shadow bg-white rounded-xl p-4 sm:p-6 flex flex-col items-center text-center">
          <img className="w-12 sm:w-14 mb-2" src={staffsImg} alt="Staffs" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#0F0F0F] mt-2">
            <CountUp end={300} enableScrollSpy scrollSpyDelay={1} />+
          </h2>
          <p className="text-sm sm:text-lg text-[#0F0F0F99] mt-1">Total Staffs</p>
        </div>
      </div>
    </div>
  );
};

export default Success;
