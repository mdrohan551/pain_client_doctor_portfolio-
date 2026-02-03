import { Calendar, ChevronRight, GraduationCap, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useGetAllDoctorsQuery } from "../../store/services/doctorsService";
import { SectionLoader } from "../Common/Loader";
import { motion } from "framer-motion";

const Doctors = ({ setAppointmentModalOpen, setSelectedDoctorId }) => {
  const { data, isLoading } = useGetAllDoctorsQuery({ count: 6 });
  const doctors = data?.getAllDoctors || [];

  const handleBookAppointment = (doctorId) => {
    if (setSelectedDoctorId) setSelectedDoctorId(doctorId);
    if (setAppointmentModalOpen) setAppointmentModalOpen(true);
  };

  if (isLoading) return <section className="py-24"><SectionLoader /></section>;

  return (
    <section id="doctors" className="relative py-24 px-6 bg-[#F8FAFB] overflow-hidden">
      {/* Background Abstract Shapes */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#17AAB0]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Smart Header */}
        <div className="text-center mb-20 space-y-4">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#17AAB0] font-black text-xs uppercase tracking-[0.5em]"
          >
            Expert Team
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black text-[#1D4D5F] tracking-tighter">
            Visionary Care by <br /> <span className="text-[#17AAB0]">Expert Hands.</span>
          </h2>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {doctors.slice(0, 6).map((doctor, idx) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Main Card */}
              <div className="bg-white rounded-[2.5rem] p-4 shadow-xl shadow-gray-200/50 border border-white transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
                
                {/* Image Wrapper */}
                <div className="relative rounded-[2rem] overflow-hidden aspect-square mb-6 bg-gray-100">
                  <img
                    src={doctor.image || `https://ui-avatars.com/api/?name=${doctor.name}&size=400&background=17AAB0&color=fff`}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Rating Tag */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-[10px] font-black text-[#1D4D5F]">4.9</span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-4 pb-4 space-y-3">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-black text-[#1D4D5F] group-hover:text-[#17AAB0] transition-colors line-clamp-1">
                      {doctor.name}
                    </h3>
                    <div className="flex items-center gap-2 text-[#17AAB0]">
                      <GraduationCap className="w-4 h-4" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">
                        {doctor.specialization || "Senior Surgeon"}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm font-medium line-clamp-2 leading-relaxed">
                    Dedicated to providing advanced ocular solutions with 15+ years of clinical excellence.
                  </p>

                  <div className="pt-4 flex items-center gap-3">
                    <button
                      onClick={() => handleBookAppointment(doctor.id)}
                      className="flex-1 bg-[#1D4D5F] text-white text-[11px] font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-[#17AAB0] transition-all shadow-lg shadow-[#1D4D5F]/20 active:scale-95"
                    >
                      Book Now
                    </button>
                    <Link 
                      to={`/doctors/${doctor.id}`}
                      className="w-12 h-12 flex items-center justify-center rounded-2xl border border-gray-100 text-[#1D4D5F] hover:bg-gray-50 transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Decorative Number Background */}
              <span className="absolute -bottom-6 -right-2 text-8xl font-black text-[#1D4D5F]/5 pointer-events-none group-hover:text-[#17AAB0]/10 transition-colors">
                0{idx + 1}
              </span>
            </motion.div>
          ))}
        </div>

        {/* View All Footer */}
        <div className="mt-20 text-center">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-4 bg-white border border-gray-100 px-10 py-5 rounded-2xl text-[#1D4D5F] font-black text-xs uppercase tracking-widest shadow-sm hover:shadow-md transition-all group"
          >
            Explore Full Medical Board
            <div className="w-6 h-6 bg-[#17AAB0] rounded-full flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
               <ChevronRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Doctors;