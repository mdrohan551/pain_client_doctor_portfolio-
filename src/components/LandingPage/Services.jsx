import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useGetAllServicesQuery } from "../../store/services/servicesService";
import { SectionLoader } from "../Common/Loader";

const Services = () => {
  const { data, isLoading } = useGetAllServicesQuery();

  const apiServices = data?.getAllServices || [];
  const staticIcons = [
    "/images/smillteeth.svg",
    "/images/parfectTeeth.svg",
    "/images/goldenTeeth.svg",
    "/images/root.svg",
    "/images/whiteningTeeth.svg",
    "/images/root.svg",
  ];
  if (isLoading) return <section className="py-24"><SectionLoader /></section>;

  return (
    <section className="py-10 lg:py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-[#4194ff] text-white text-[10px] font-bold uppercase px-4 py-1.5 rounded-full mb-5 inline-block tracking-[0.2em]"
          >
            Our Service
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-xl lg:text-5xl font-bold text-[#1a1a1a] max-w-2xl mx-auto leading-tight"
          >
            Personalized Dental Care Solutions
          </motion.h2>
        </div>

        {/* Services Grid (API Data + Static Icons) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {apiServices.slice(0, 6).map((service, idx) => (
            <motion.div
              key={service.id || idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: "easeOut" }}
              className="bg-white p-5 lg:p-10 rounded-[40px] border border-gray-50 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(65,148,255,0.1)] transition-all duration-500 group"
            >
              {/* Header inside Card: Icon + Title */}
              <div className="flex items-center gap-5 mb-8">
                {/* Icon Circle */}
                <div className="w-[70px] h-[70px] rounded-full bg-[#4194ff] flex items-center justify-center shrink-0 shadow-lg shadow-blue-100 group-hover:scale-110 transition-transform duration-500">
                  <img

                    src={staticIcons[idx % staticIcons.length]}
                    alt={service.title}
                    className="w-9 h-9 brightness-0 invert"
                  />
                </div>
                <h3 className="text-md font-medium text-[#1a1a1a] leading-tight group-hover:text-[#4194ff] transition-colors">
                  {service.title}
                </h3>
              </div>

              {/* Horizontal Line */}
              <div className="w-full h-[1px] bg-gray-100 mb-8"></div>

              {/* Description from API */}
              <p className="text-gray-500 text-[16px] leading-relaxed mb-10 min-h-[70px] line-clamp-3">
                {service.description || service.desc || "Professional dental care services for your healthy smile."}
              </p>

              {/* Read More Link */}
              <Link
                to={`/services/${service.id}`}
                className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#1a1a1a] relative group/link"
              >
                Read More
                <span className="absolute -bottom-1 left-0 w-8 h-[2px] bg-[#1a1a1a] group-hover/link:w-full transition-all duration-300"></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;