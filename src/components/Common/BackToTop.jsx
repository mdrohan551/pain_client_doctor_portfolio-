import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Show/Hide Logic
      if (window.scrollY > 50) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Progress Calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPosition = window.scrollY;
      const scrollPercentage = (scrollPosition / totalHeight) * 100;
      setProgress(scrollPercentage);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // SVG parameters for the progress circle
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-[999] cursor-pointer group"
        >
          <div className="relative flex items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="w-14 h-14 rotate-[-90deg]">
              {/* Background Gray Circle */}
              <circle
                cx="28"
                cy="28"
                r={radius}
                className="stroke-gray-100"
                strokeWidth="4"
                fill="none"
              />
              {/* Active Progress Circle */}
              <motion.circle
                cx="28"
                cy="28"
                r={radius}
                className="stroke-[#17AAB0]"
                strokeWidth="4"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: offset }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            {/* Icon Button */}
            <div className="absolute w-10 h-10 bg-[#1D4D5F] rounded-full flex items-center justify-center text-white shadow-lg group-hover:bg-[#17AAB0] transition-colors duration-300">
              <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-300" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;