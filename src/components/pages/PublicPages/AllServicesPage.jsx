import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAllServicesQuery } from "../../../store/services/servicesService";
import AppointmentForm from "../../Appointment/AppointmentForm";
import { PageLoader } from "../../Common/Loader";
import { useSeo } from "../../SEO/useSeo";

const AllServicesPage = () => {
  const { data, isLoading } = useGetAllServicesQuery({ query: "all" });
  const services = data?.getAllServices || [];
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);

  useSeo(
    "Excellence In Care | Our Healthcare Services",
    "Experience the best dental and medical solutions. We combine advanced technology with expert medical care for your healthy smile.",
    "dental solutions, medical services, dental care, healthcare services, oral health"
  );

  const staticIcons = [
    "/images/smillteeth.svg",
    "/images/parfectTeeth.svg",
    "/images/goldenTeeth.svg",
    "/images/root.svg",
    "/images/whiteningTeeth.svg",
    "/images/root.svg",
  ];

  if (isLoading) return <div className="h-screen"><PageLoader text="Loading Premium Services..." /></div>;

  return (
    <div className="min-h-screen bg-[#FDFEFF]">

      {/* --- Smart Hero Section --- */}
      <div className="relative pt-24 lg:pt-40 pb-10 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#F4F9FA] to-white">
        <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#4194ff]/5 rounded-full blur-[80px] md:blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 md:space-y-6"
          >
            <span className="bg-[#4194ff] text-white text-[10px] font-bold uppercase px-5 py-2 rounded-full inline-flex items-center gap-2 tracking-[0.2em] shadow-lg shadow-blue-100">
              <Sparkles size={12} /> Excellence In Care
            </span>
            <h1 className="text-3xl md:text-7xl font-bold text-[#1a1a1a] tracking-tight leading-[1.2] md:leading-[1.1]">
              Experience the Best <br />
              <span className="text-[#4194ff]">Healthcare Solutions</span>
            </h1>
            <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
              We combine advanced technology with expert medical care to ensure you get
              the best treatment possible for your optimal health.
            </p>
          </motion.div>
        </div>
      </div>

      {/* --- Services Grid Section --- */}
      <main className="container mx-auto pb-10 lg:pb-20 px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, idx) => (
            <motion.div
              key={service.id || idx}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              className="bg-white p-6 lg:p-10 rounded-[30px] md:rounded-[40px] border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(65,148,255,0.1)] transition-all duration-500 group relative flex flex-col h-full"
            >
              {/* Top Section: Icon and Title */}
              <div className="flex items-center gap-4 md:gap-6 mb-6">
                <div className="w-14 h-14 md:w-[75px] md:h-[75px] rounded-2xl bg-[#4194ff] flex items-center justify-center shrink-0 shadow-lg shadow-blue-100 group-hover:rotate-6 transition-transform duration-500 overflow-hidden">
                  {/* Priority: Show static icon for branding, or service image if needed */}
                  <img
                    src={staticIcons[idx % staticIcons.length]}
                    alt="icon"
                    className="w-7 h-7 md:w-10 md:h-10 brightness-0 invert object-contain"
                  />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[#1a1a1a] leading-tight group-hover:text-[#4194ff] transition-colors">
                  {service.title}
                </h3>
              </div>

              {/* Service Feature Image (Full Responsive) */}
              {service.image && (
                <div className="mb-6 rounded-2xl overflow-hidden h-60 w-full bg-gray-50">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              )}

              {/* Description Body */}
              <div className="flex-1">
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3 font-medium">
                  {service.short_description || service.description || "Leading the way in medical innovation with patient-first precision and care."}
                </p>
              </div>

              {/* Footer Action */}
              <div className="pt-6 border-t border-gray-100 flex items-center justify-between mt-auto">
                <Link
                  to={`/services/${ service.id}`}
                  className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#1a1a1a] group/link"
                >
                  Learn More
                  <ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform text-[#4194ff]" />
                </Link>
                <div className="w-2 h-2 rounded-full bg-[#4194ff] group-hover:scale-[2.5] transition-transform duration-500 opacity-20" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>

      <AppointmentForm isOpen={appointmentModalOpen} onClose={() => setAppointmentModalOpen(false)} />
    </div>
  );
};

export default AllServicesPage;