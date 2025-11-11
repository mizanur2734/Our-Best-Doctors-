import { Link, useLoaderData, useParams } from "react-router";
import { CiStopwatch } from "react-icons/ci";
import { addToStoredBd } from "../utility/addToCard";
import { toast } from "react-toastify";
const BooksDetails = () => {
  const data = useLoaderData();
  console.log(data);
  const { id } = useParams();
  console.log(id);
  const singleId = data.find((doctor) => doctor.id === parseInt(id));
  console.log(singleId);
  const {
    availability_badge,
    name,
    education,
    registration_number,
    image,
    workplace,
    availability,
    fee,
  } = singleId;
  const handleMarkCard = (id) => {
    toast("Appointment successfully!");
    addToStoredBd(id);
  };
  return (
    <div className=" mx-auto px-8 md:px-12 lg:px-24">
      <div className="mb-4 text-center shadow-sm p-8 bg-[#FFFFFF] rounded-2xl">
        <h2 className="text-[#141414] text-3xl font-bold">
          Doctor’s Profile Details
        </h2>

        <p className="text-[#141414B3] text-[16px] mt-2">
          A doctor's profile typically includes their specialization, education,
          experience, skills, and professional achievements.
        </p>
      </div>
      <div className="card card-side shadow-sm rounded-2xl gap-8 p-8 bg-[#FFFFFF]">
        <figure>
          <img
            className="w-[400px] h-[250px] bg-cover rounded-2xl "
            src={image}
            alt="Movie"
          />
        </figure>
        <div className="">
          <h2 className="mt-1 card-title text-3xl text-[#0F0F0F]">{name}</h2>
          <p className="mt-1 text-[#0F0F0F99] text-lg">{education}</p>
          <h5 className="mt-3 text-[#0F0F0F80] text-sm">Working at</h5>
          <h4 className="text-[#0F0F0F] text-lg">{workplace}</h4>
          <hr className="mt-2 text-[#0F0F0F33]  btn-dash" />
          <h5 className="mt-2 text-sm text-[#0F0F0FB3]">
            Reg No:{registration_number}
          </h5>
          <hr className="mt-2 text-[#0F0F0F33]  btn-dash w-96" />

          <div className="flex items-center gap-4 mt-2">
            <p className="text-lg text-[#0F0F0F]">{availability_badge}</p>
            {availability.map((avail) => (
              <button className="text-[#FFA000] bg-[#FFA0001A] p-1.5 rounded-4xl">
                {avail}
              </button>
            ))}
          </div>
          <div className="flex">
            <p className="text-[16px] text-[#141414]">
              Consultation Fee:{" "}
              <span className="text-blue-500">Taka:{fee}</span> (incl. Vat){" "}
              <span className="text-blue-500">Per consultation</span>
            </p>
            <p> </p>
          </div>
        </div>
      </div>
      <div className="mt-4 text-center shadow-sm p-8 bg-[#FFFFFF] rounded-2xl">
        <h3 className="text-2xl text-[#141414]">Book an Appointment</h3>
        <hr className="text-[#0F0F0F33] text-center mx-auto mt-2 btn-dash w-" />
        <div className="flex justify-between">
          <h5 className="mt-2  text-lg text-[#0F0F0F]">{availability_badge}</h5>
          <h5 className="mt-2 text-sm bg-[#09982F1A] p-2 rounded-3xl text-[#09982F]">
            Doctor Available Today
          </h5>
        </div>
        <hr className="text-[#0F0F0F1A] mt-2" />
        <p className="flex items-center text-sm text-[#9a855f] mt-2 bg-[#FFA0001A] p-2 rounded-3xl">
          <CiStopwatch size={20} />
          Due to high patient volume, we are currently accepting appointments
          for today only. We appreciate your understanding and cooperation.
        </p>
        <Link to="/booking">
          <button
            onClick={() => handleMarkCard(id)}
            className="mt-6 text-lg text-[#FFFFFF] btn w-3xl bg-[#176AE5] rounded-4xl"
          >
            Book Appointment Now
          </button>
        </Link>
      </div>
    </div>
  );
};

export default BooksDetails;
