import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Treatment = () => {
  const treatmentData = [
    {
      id: "smile-design",
      label: "Smile Design Clinic",
      desc: "Transform your smile with customized cosmetic treatments that enhance smile.",
      image: "/images/smillT.webp", 
      icon: "/images/smillteeth.svg",
      position: { top: "25%", left: "5%" },
      infoPos: "top-full mt-4 left-0"
    },
    {
      id: "teeth-whitening",
      label: "Teeth Whitening",
      desc: "Brighten your smile with our professional whitening treatments, designed.",
      image: "/images/whiteningT.webp",
      icon: "/images/whiteningTeeth.svg",
      position: { top: "15%", right: "10%" },
      infoPos: "top-full mt-4 right-0"
    },
    {
      id: "general-dentistry",
      label: "General Dentistry",
      desc: "We provide comprehensive dental care, including routine cleanings.",
      image: "/images/generalT.webp",
      icon: "/images/root.svg",
      position: { top: "55%", right: "2%" },
      infoPos: "top-full mt-4 right-0"
    },
    {
      id: "dental-implants",
      label: "Dental Implants",
      desc: "Replace missing teeth with durable dental implants, providing a natural-looking.",
      image: "/images/DentalT.webp",
      icon: "/images/goldenTeeth.svg",
      position: { bottom: "5%", left: "45%" },
      infoPos: "bottom-full mb-4 left-1/2 -translate-x-1/2"
    },
    {
      id: "smile-solutions",
      label: "Smile Solutions",
      desc: "Achieve a radiant smile with our teeth whitening and cosmetic treatments.",
      image: "/images/solutiont.webp",
      icon: "/images/parfectTeeth.svg",
      position: { bottom: "20%", left: "0%" },
      infoPos: "bottom-full mb-4 left-0"
    },
  ];

  const [activeTab, setActiveTab] = useState(treatmentData[0]);

  return (
    <section className="py-10 md:py-24 bg-white ">
      <div className="container mx-auto px-6">
        <div className="mb-10 md:mb-16">
          <span className="bg-[#4194ff] text-white text-[10px] font-bold uppercase px-4 py-1.5 rounded-full tracking-widest inline-block mb-4">
            Treatment
          </span>
          <h2 className="text-xl md:text-[52px] font-bold text-[#1a1a1a] leading-[1.1]">
            Comprehensive Care For <br className="hidden md:block" /> Healthy Smiles
          </h2>
        </div>

        <div className="md:hidden flex overflow-x-auto gap-3 pb-8 no-scrollbar">
          {treatmentData.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border-none outline-none
                ${activeTab.id === item.id ? 'bg-[#4194ff] text-white shadow-md' : 'bg-[#f4f7fa] text-[#444]'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="relative max-w-6xl mx-auto min-h-[550px] md:h-[700px] flex flex-col md:flex-row items-center justify-center">
          <div className="absolute w-full h-full border border-gray-100 rounded-full hidden md:block"></div>

          <div className="relative z-10 w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full overflow-hidden border border-gray-100 shadow-sm bg-white p-2 shrink-0">
             <div className="w-full h-full rounded-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeTab.id}
                    src={activeTab.image}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="w-full h-full object-cover"
                    alt={activeTab.label}
                  />
                </AnimatePresence>
             </div>
          </div>

          <div className="md:hidden w-full mt-10">
             <AnimatePresence mode="wait">
               <motion.div 
                 key={activeTab.id}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
                 className="bg-white p-6 rounded-[25px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-blue-50 text-center"
               >
                  <div className="w-14 h-14 bg-[#4194ff] rounded-[18px] flex items-center justify-center mb-4 mx-auto shadow-lg shadow-blue-100">
                    <img src={activeTab.icon} className="w-7 h-7 brightness-0 invert" alt="icon" />
                  </div>
                  <h4 className="font-bold text-[#1a1a1a] text-lg mb-2">{activeTab.label}</h4>
                  <p className="text-[#666] text-sm leading-relaxed">{activeTab.desc}</p>
               </motion.div>
             </AnimatePresence>
          </div>

          {treatmentData.map((item) => (
            <div
              key={item.id}
              className="absolute z-20 group hidden md:block"
              style={item.position}
            >
              <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab(item)}>
                <div className={`w-3.5 h-3.5 rounded-full border-[3px] border-white ring-2 ring-[#4194ff] transition-all duration-300 shadow-sm
                    ${activeTab.id === item.id ? 'bg-[#4194ff] scale-125' : 'bg-white'}`}>
                </div>
                
                <button className={`px-6 py-3 rounded-[15px] text-[15px] font-bold transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.05)] whitespace-nowrap
                  ${activeTab.id === item.id ? 'bg-[#4194ff] text-white' : 'bg-[#f4f7fa] text-[#444] hover:bg-gray-100'}`}>
                  {item.label}
                </button>
              </div>

              <AnimatePresence>
                {activeTab.id === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`absolute ${item.infoPos} w-[280px] bg-white p-6 rounded-[20px] shadow-[0_15px_50px_rgba(0,0,0,0.08)] border border-blue-50 z-30`}
                  >
                    <div className="w-14 h-14 bg-[#4194ff] rounded-[15px] flex items-center justify-center mb-4 shadow-lg shadow-blue-100">
                      <img src={item.icon} className="w-8 h-8 brightness-0 invert" alt="icon" />
                    </div>
                    <p className="text-[#666] text-[14px] leading-relaxed">
                      {item.desc}
                    </p>
                    <div className="absolute -top-2 left-10 w-4 h-4 bg-white rotate-45 border-l border-t border-blue-50"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Treatment;