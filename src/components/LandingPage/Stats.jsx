import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const AnimatedNumber = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Number ar Suffix alada kora (Ex: "50K+" -> 50 ar "K+")
  const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = numericValue / (duration / 16); 

      const timer = setInterval(() => {
        start += increment;
        if (start >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, numericValue]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
};

const Stats = () => {
  const stats = [
    { number: "50K+", label: "Happy Patients", color: "from-[#17AAB0] to-[#1D4D5F]" },
    { number: "25+", label: "Expert Doctors", color: "from-blue-500 to-blue-700" },
    { number: "15+", label: "Years Experience", color: "from-emerald-500 to-teal-700" },
    { number: "98%", label: "Success Rate", color: "from-[#1D4D5F] to-black" },
  ];

  return (
    <section className="py-20 px-6 bg-primary-100/20">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-xl border border-gray-50 bg-white shadow-sm text-center hover:shadow-xl transition-all duration-500"
            >
              <h3 className={`text-4xl md:text-5xl font-black mb-2 bg-linear-to-r ${stat.color} bg-clip-text text-transparent tracking-tighter`}>
                <AnimatedNumber value={stat.number} />
              </h3>
              <p className="text-gray-400 text-[10px] uppercase font-black tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;