import { motion } from "framer-motion";
import { ArrowLeft, Zap, Activity, Clock, Shield } from "lucide-react";
import { useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { useGetServiceDetailsQuery } from "../../../store/services/servicesService";

import AppointmentForm from "../../Appointment/AppointmentForm";
import Loader from "../../Common/Loader";
import Header from "../../LandingPage/Header";
import { useSeo } from "../../SEO/useSeo";

const ServiceDetailsPage = () => {
  const { id } = useParams();
  const { data: serviceData, isLoading } = useGetServiceDetailsQuery(id);
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);

  // API Data Normalization
  const service = serviceData?.data || serviceData;

  useSeo(
    service ? `${service.title} | Healthcare Services` : "Loading Service...",
    service?.short_description || service?.description,
    `${service?.title}, medical services, healthcare specialization`
  );

  if (isLoading) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <Loader size="lg" showBranding text="Loading specialization..." />
    </div>
  );

  if (!service) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary-950 mb-4 tracking-tight">Service Not Found</h2>
        <NavLink to="/services" className="text-primary-500 font-bold flex items-center justify-center gap-2">
          <ArrowLeft size={18} /> Back to Services
        </NavLink>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col font-sans selection:bg-primary-100 selection:text-primary-700">
      <Header setAppointmentModalOpen={setAppointmentModalOpen} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <NavLink
              to="/services"
              className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-primary-600 transition-all mb-8"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
              Back to specializations
            </NavLink>

            <h1 className="text-xl md:text-6xl font-bold text-primary-950 tracking-tighter leading-[0.9] mb-2 lg:mb-5">
              {service.title}
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 font-medium leading-relaxed">
              {service.short_description}
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-16">
            {/* Dynamic Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative rounded-[2rem] overflow-hidden bg-slate-100 aspect-[16/9] shadow-2xl shadow-slate-200"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1579152276503-750170a4b88a?q=80&w=2070" }}
              />
              {service.status && (
                <div className="absolute top-8 left-8">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-primary-950 shadow-sm border border-white">
                    Currently Available
                  </span>
                </div>
              )}
            </motion.div>

            {/* Description Section */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                  <Activity size={24} />
                </div>
                <h3 className="text-3xl font-bold text-primary-950 tracking-tight">About this Service</h3>
              </div>
              
              <div className="prose prose-slate prose-lg max-w-none">
                <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                  {service.description}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-32 space-y-6">
              {/* Booking Card */}
              <div className="bg-primary-950 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
                <div className="relative z-10">
                  <h4 className="text-3xl font-bold mb-4 tracking-tight">Book an Appointment</h4>
                  <p className="text-primary-200/70 text-base mb-10 font-medium leading-relaxed">
                    Ready to start your treatment? Schedule a session for <span className="text-white underline decoration-primary-500 underline-offset-4">{service.title}</span> today.
                  </p>

                  <button
                    onClick={() => setAppointmentModalOpen(true)}
                    className="w-full bg-primary-500 hover:bg-white text-white hover:text-primary-950 py-5 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 group/btn"
                  >
                    Proceed to Booking 
                    <Zap size={18} className="fill-current group-hover/btn:scale-125 transition-transform" />
                  </button>
                </div>
                
                {/* Decorative background shape */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary-900 rounded-full blur-3xl opacity-50 group-hover:bg-primary-500 transition-colors duration-700" />
              </div>

              {/* Status Info */}
              <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b border-slate-50 pb-6">
                  <div className="flex items-center gap-3 text-slate-400">
                    <Clock size={18} />
                    <span className="text-xs font-black uppercase tracking-widest">Service Status</span>
                  </div>
                  <span className={`text-sm font-bold px-3 py-1 rounded-lg ${service.status ? 'text-green-600 bg-green-50' : 'text-amber-600 bg-amber-50'}`}>
                    {service.status ? "Accepting Patients" : "Contact for Info"}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary-500 shrink-0">
                    <Shield size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary-950 mb-1">Verified Specialization</p>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      This service is provided by board-certified healthcare professionals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <AppointmentForm
        isOpen={appointmentModalOpen}
        onClose={() => setAppointmentModalOpen(false)}
      />
    </div>
  );
};

export default ServiceDetailsPage;