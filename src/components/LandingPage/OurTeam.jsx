import React from 'react';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useGetAllDoctorsQuery } from "../../store/services/doctorsService";
import { SectionLoader } from "../Common/Loader";
import LinkButton from '../button/LinkButton';
import { ExternalLink } from 'lucide-react';

const OurTeam = ({ setAppointmentModalOpen, setSelectedDoctorId }) => {
  // Dynamic Data Fetching
  const { data, isLoading } = useGetAllDoctorsQuery({ count: 4 });
  const doctors = data?.getAllDoctors || [];

  const handleBookAppointment = (doctorId) => {
    if (setSelectedDoctorId) setSelectedDoctorId(doctorId);
    if (setAppointmentModalOpen) setAppointmentModalOpen(true);
  };

  if (isLoading) return <SectionLoader />;

  return (
    <section className="py-10 lg:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-left"
          >
            <span className="bg-[#4194ff]/10 text-[#4194ff] text-[12px] font-bold uppercase px-5 py-2 rounded-full tracking-widest inline-block mb-4">
              Meet Our Experts
            </span>
            <h2 className="text-xl md:text-6xl font-bold text-[#1a1a1a] leading-[1.1]">
              Experts In Personalized <br /> Dental Care
            </h2>
          </motion.div>
          <LinkButton text="View Medical Board" link="/doctors" />
        </div>

        {/* Dynamic Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {doctors.map((doctor, idx) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative rounded-[30px] overflow-hidden aspect-[4/5] mb-6 shadow-none group-hover:shadow-[0_20px_50px_rgba(65,148,255,0.15)] transition-all duration-500 transform group-hover:-translate-y-2">

                <div className="absolute inset-0 bg-[#f4f8ff] z-0" />

                <img
                  src={doctor.image || `https://ui-avatars.com/api/?name=${doctor.name}&size=400&background=4194ff&color=fff`}
                  alt={doctor.name}
                  className="relative z-10 w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-out"
                />



                {/* Hover Overlay with Action Button */}
                <div className="absolute inset-0 bg-gradient-to-t  from-[#4194ff]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-end justify-center pb-8">
                  <button
                    onClick={() => handleBookAppointment(doctor.id)}
                    className="bg-white text-[#4194ff] cursor-pointer px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                  >
                    Book Now
                  </button>
                </div>
              </div>

              {/* Content Area */}
              <div className="text-center transition-all duration-300">
                <p className="text-[#4194ff] text-[12px] font-bold uppercase tracking-[2px] mb-2">
                  {doctor.specialization || "Dental Specialist"}
                </p>
                <Link to={`/doctors/${doctor.id}`} className='flex justify-center items-center gap-2'>
                  <h3 className="text-[22px] font-extrabold text-[#1a1a1a] group-hover:text-[#4194ff] transition-colors line-clamp-1">
                    {doctor.name}
                  </h3>
                  <ExternalLink size={18} className='text-primary-400' />
                </Link>
                {/* Degree/Education badge */}
                <span className="text-[10px] text-gray-400 font-medium uppercase mt-1 inline-block border-t border-gray-100 pt-1">
                  {doctor.degrees || "BDS, MDS"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-12 md:hidden flex justify-center">
          <Link to="/doctors" className="bg-[#1a1a1a] text-white px-10 py-4 rounded-full font-bold shadow-lg">
            View All Members
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OurTeam;