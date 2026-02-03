import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SubmitButton from "../button/SubmitButton";
import CounterUp from "../Common/CounterUp";
import { useGetActiveBannersQuery } from "../../store/services/Banner";
import HeroSkeleton from "../Common/HeroSkeleton";
import { useSeo } from "../SEO/useSeo";


const Hero = ({ onOpenModal }) => {
  const { data, isLoading: bannerLoading } = useGetActiveBannersQuery();
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const activeBanners = data || [];

  // --- SEO Logic Start ---

  const currentBanner = activeBanners[currentSlide];

  useSeo(
    currentBanner?.title,
    currentBanner?.description,
    "dental care, advanced dental, clinic",
    currentBanner?.image
  );
  // --- SEO Logic End ---

  const [sliderRef, instanceRef] = useKeenSlider({
    initial: 0,
    loop: true,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
  });

  useEffect(() => {
    let timeout;
    let mouseOver = false;

    function clearNextTimeout() {
      clearTimeout(timeout);
    }

    function nextTimeout() {
      clearTimeout(timeout);
      if (mouseOver || !instanceRef.current) return;
      timeout = setTimeout(() => {
        instanceRef.current?.next();
      }, 5000);
    }

    if (instanceRef.current) {
      const container = instanceRef.current.container;
      const handleMouseOver = () => { mouseOver = true; clearNextTimeout(); };
      const handleMouseOut = () => { mouseOver = false; nextTimeout(); };

      container.addEventListener("mouseover", handleMouseOver);
      container.addEventListener("mouseout", handleMouseOut);
      instanceRef.current.on("animationEnded", nextTimeout);
      instanceRef.current.on("updated", nextTimeout);

      nextTimeout();

      return () => {
        container.removeEventListener("mouseover", handleMouseOver);
        container.removeEventListener("mouseout", handleMouseOut);
        clearNextTimeout();
      };
    }
  }, [instanceRef, loaded, data]);

  if (bannerLoading) {
    return (
      <HeroSkeleton />
    );
  }

  const happyClients = [
    { id: 1, img: "https://i.pravatar.cc/100?img=1" },
    { id: 2, img: "https://i.pravatar.cc/100?img=2" },
    { id: 3, img: "https://i.pravatar.cc/100?img=3" },
    { id: 4, img: "https://i.pravatar.cc/100?img=4" },
  ];

  return (
    <section className="relative bg-white py-6 lg:py-10 px-4 lg:px-8 mt-16 lg:mt-12 text-left">
      <div className="container mx-auto">
        <div ref={sliderRef} className="keen-slider rounded-[32px] lg:rounded-[50px] shadow-2xl shadow-primary-100/30 overflow-hidden">
          {activeBanners.map((banner) => (
            <div key={banner.id} className="keen-slider__slide">
              <div className="relative grid lg:grid-cols-12 items-stretch bg-primary-50 min-h-[550px] lg:min-h-[650px]">

                <div className="lg:col-span-6 px-6 py-5 lg:p-16 flex flex-col justify-center z-10 order-2 lg:order-1">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm mb-6 border border-primary-100">
                      <div className="p-2 bg-primary-500 rounded-full">
                        <img src="/images/handTeeth.svg" alt="icon" className="w-8 h-8 lg:w-10 lg:h-10" />
                      </div>
                      <span className="text-xs lg:text-sm font-bold text-primary-700 uppercase tracking-wider px-2">Advanced Dental Care</span>
                    </div>

                    {/* Title with Line Clamp (2 Lines) */}
                    <h1 className="text-4xl lg:text-6xl text-secondary-900 leading-tight font-bold tracking-tighter whitespace-pre-line line-clamp-2 overflow-hidden">
                      {banner.title}
                    </h1>

                    {/* Description with Line Clamp (3 Lines) */}
                    <div className="relative group">
                      <p className="text-secondary-600 text-base lg:text-lg mt-6 mb-2 max-w-lg leading-relaxed line-clamp-3 overflow-hidden">
                        {banner.description}
                      </p>

                      {/* View More Link - Visible only if content overflows */}
                      <Link
                        to="/pages/about-us"
                        className="text-primary-600 font-semibold text-sm hover:underline inline-block mb-6"
                      >
                        View More
                      </Link>
                    </div>

                    <div className="mb-10">
                      <SubmitButton
                        text="Book Appointment Now"
                        onClick={onOpenModal}
                        className="!rounded-full px-10 py-4 shadow-lg hover:shadow-primary-200 transition-all active:scale-95"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 p-4 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/60 max-w-max">
                      <div className="flex -space-x-3">
                        {happyClients.map((client) => (
                          <img key={client.id} src={client.img} className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border-2 border-white object-cover shadow-sm" alt="Client" />
                        ))}
                      </div>
                      <div className="h-10 w-[1px] bg-primary-200 hidden sm:block mx-2"></div>
                      <div>
                        <div className="flex text-yellow-500 gap-0.5 mb-0.5">
                          {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                        </div>
                        <p className="text-secondary-800 font-bold text-xs lg:text-sm">
                          <CounterUp value="50000" />+ Happy Patients
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="lg:col-span-6 h-72 lg:h-auto relative order-1 lg:order-2 overflow-hidden">
                  <img
                    src={banner.image}
                    className="w-full h-full object-cover"
                    alt={banner.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-50 lg:bg-gradient-to-r lg:from-primary-50/80 lg:to-transparent via-transparent"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {loaded && instanceRef.current && activeBanners.length > 1 && (
          <div className="flex justify-center items-center gap-2 mt-6">
            {[...Array(instanceRef.current.track.details.slides.length).keys()].map((idx) => (
              <button
                key={idx}
                onClick={() => instanceRef.current?.moveToIdx(idx)}
                className={`transition-all duration-300 rounded-full h-2 ${currentSlide === idx ? "bg-primary-600 w-8" : "bg-primary-200 w-2"}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;