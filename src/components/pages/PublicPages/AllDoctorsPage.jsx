import {  ChevronRight, Star, Search, Filter, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAllDoctorsQuery } from "../../../store/services/doctorsService";
import AppointmentForm from "../../Appointment/AppointmentForm";
import { PageLoader } from "../../Common/Loader";

import { motion, AnimatePresence } from "framer-motion";

import { useSeo } from "../../SEO/useSeo";

const AllDoctorsPage = () => {
  const { data, isLoading } = useGetAllDoctorsQuery({ query: "all" });
  const doctors = data?.getAllDoctors || [];

  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);

  useSeo(
    "Verified Medical Board | Specialist Directory",
    "Meet our world-class medical specialists. Search our database of elite professionals committed to diagnostic excellence and your health.",
    "doctors, specialists, medical board, physician directory, healthcare experts"
  );


  // Search State
  const [searchTerm, setSearchTerm] = useState("");


  const handleBookAppointment = (doctorId) => {
    setSelectedDoctorId(doctorId);
    setAppointmentModalOpen(true);
  };

  // --- Front-end Search Logic ---

  const filteredDoctors = doctors.filter((doctor) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      doctor.name.toLowerCase().includes(searchLower) ||
      (doctor.specialization && doctor.specialization.toLowerCase().includes(searchLower))
    );
  });

  return (
    <div className="min-h-screen bg-white">


      {/* Hero Header Section */}
      <section className="relative pt-30 lg:pt-40 pb-10 lg:pb-20 overflow-hidden bg-gray-50/50">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="space-y-6 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-600 shadow-sm"
              >
                <ShieldCheck size={14} className="animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Verified Medical Board</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xl md:text-7xl font-black flex gap-3 lg:flex-col text-secondary-900 tracking-tighter leading-none"
              >
                World-Class <br />
                <span className="text-primary-500">Specialists.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-gray-500 text-sm font-medium leading-relaxed"
              >
                Search our database of elite medical professionals. Our specialists use advanced diagnostic excellence to ensure your health.
              </motion.p>
            </div>

            {/* Search Input Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full lg:max-w-md"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-primary-500/20 rounded-[2rem] blur opacity-0 group-focus-within:opacity-100 transition-opacity" />
                <div className="relative flex items-center bg-white p-2 rounded-[1.8rem] shadow-xl shadow-gray-200/50 border border-gray-100">
                  <div className="pl-5 text-primary-500">
                    <Search size={20} />
                  </div>
                  <input
                    type="text"
                    placeholder="Type name or specialty..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent outline-none text-sm font-bold text-secondary-900 w-full px-4 py-3"
                  />
                  <div className="p-3 bg-primary-50 text-primary-500 rounded-2xl">
                    <Filter size={18} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="container mx-auto px-6 py-0 lg:py-24">
        {isLoading ? (
          <div className="py-20 flex justify-center">
            <PageLoader text="Syncing specialists database..." />
          </div>
        ) : filteredDoctors.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32 bg-gray-50 rounded-[4rem] border border-dashed border-gray-200"
          >
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Search className="text-gray-300" size={32} />
            </div>
            <p className="text-secondary-900 font-black text-xl tracking-tight">No specialists found for "{searchTerm}"</p>
            <p className="text-gray-400 text-sm mt-2">Check the spelling or try searching for a specialty like "Surgeon".</p>
          </motion.div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredDoctors.map((doctor, idx) => (
                <motion.div
                  key={doctor.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative"
                >
                  <div className="relative bg-white rounded-xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-50 transition-all duration-700 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] hover:-translate-y-3">

                    <div className="relative rounded-xl overflow-hidden aspect-[4/4] mb-8 bg-gray-100">
                      <img
                        src={doctor.image || `https://ui-avatars.com/api/?name=${doctor.name}&size=600&background=17AAB0&color=fff`}
                        alt={doctor.name}
                        className="w-full h-fit object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 scale-[1.05] group-hover:scale-100"
                      />
                 
                    </div>

                    <div className="px-3 pb-3 space-y-5">
                      <div className="space-y-2 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-2 text-primary-500">
                          <div className="h-1 w-6 bg-primary-500 rounded-full" />
                          <span className="text-[9px] font-black uppercase tracking-[0.3em]">
                            {doctor.specialization || "Clinical Expert"}
                          </span>
                        </div>
                        <h3 className="text-xl font-black text-secondary-900 group-hover:text-primary-500 transition-colors tracking-tighter leading-tight line-clamp-1">
                          {doctor.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3 pt-2">
                        <button
                          onClick={() => handleBookAppointment(doctor.id)}
                          className="flex-[2] bg-secondary-900 cursor-pointer text-white text-[10px] font-black uppercase tracking-[0.2em] py-5 rounded-[1.5rem] hover:bg-primary-500 transition-all shadow-xl shadow-secondary-900/10 active:scale-95"
                        >
                          Book Now
                        </button>
                        <Link
                          to={`/doctors/${doctor.id}`}
                          className="flex-1 h-[60px] flex items-center justify-center rounded-[1.5rem] border border-gray-100 text-secondary-900 hover:bg-primary-50 hover:border-primary-100 transition-all"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>



      <AppointmentForm
        isOpen={appointmentModalOpen}
        onClose={() => setAppointmentModalOpen(false)}
        preSelectedDoctorId={selectedDoctorId}
      />
    </div>
  );
};

export default AllDoctorsPage;