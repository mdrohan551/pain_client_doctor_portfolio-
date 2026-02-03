import React, { useState, useEffect } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { useGetAllTestimonialsQuery } from '../../store/services/testimonialsService';

const TestimonialSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [loaded, setLoaded] = useState(false);

    const { data: testimonialData, isLoading } = useGetAllTestimonialsQuery({
        query: 'all',
        status: true 
    });

    const testimonials = testimonialData?.getAllTestimonials || [];

    const [sliderRef, instanceRef] = useKeenSlider({
        initial: 0,
        loop: true,
        slides: {
            perView: 3,
            spacing: 30,
        },
        breakpoints: {
            "(max-width: 1024px)": {
                slides: { perView: 2, spacing: 20 },
            },
            "(max-width: 768px)": {
                slides: { perView: 1, spacing: 10 },
            },
        },
        slideChanged(slider) {
            setCurrentSlide(slider.track.details.rel);
        },
        created() {
            setLoaded(true);
        },
    }, [
        // Auto-slide Plugin
        (slider) => {
            let timeout;
            let mouseOver = false;
            function clearNextTimeout() {
                clearTimeout(timeout);
            }
            function nextTimeout() {
                clearTimeout(timeout);
                if (mouseOver) return;
                timeout = setTimeout(() => {
                    slider.next();
                }, 3000); // 3 seconds interval
            }
            slider.on("created", () => {
                slider.container.addEventListener("mouseover", () => {
                    mouseOver = true;
                    clearNextTimeout();
                });
                slider.container.addEventListener("mouseout", () => {
                    mouseOver = false;
                    nextTimeout();
                });
                nextTimeout();
            });
            slider.on("dragStarted", clearNextTimeout);
            slider.on("animationEnded", nextTimeout);
            slider.on("updated", nextTimeout);
        },
    ]);

    // Update slider when data is fetched
    useEffect(() => {
        if (instanceRef.current) {
            instanceRef.current.update();
        }
    }, [testimonials]);

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
                ★
            </span>
        ));
    };

    const SkeletonCard = () => (
        <div className="bg-gray-50 p-10 rounded-xl h-[380px] animate-pulse border border-gray-100">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
            </div>
            <div className="h-[1px] bg-gray-200 w-full mb-8"></div>
            <div className="space-y-3">
                <div className="h-3 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
            </div>
        </div>
    );

    return (
        <section className="py-10 lg:py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
                    <div>
                        <span className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                            Testimonial
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
                            Our Happy Clients What Say <br className="hidden md:block" /> About Us
                        </h2>
                    </div>

                    {!isLoading && loaded && instanceRef.current && testimonials.length > 1 && (
                        <div className="flex gap-4">
                            <button
                                onClick={(e) => e.stopPropagation() || instanceRef.current?.prev()}
                                className="w-10 lg:w-12 h-10 lg:h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all cursor-pointer"
                            >
                                <span className="text-xl">←</span>
                            </button>
                            <button
                                onClick={(e) => e.stopPropagation() || instanceRef.current?.next()}
                                className="w-10 lg:w-12 h-10 lg:h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all cursor-pointer"
                            >
                                <span className="text-xl">→</span>
                            </button>
                        </div>
                    )}
                </div>

                <div ref={sliderRef} className="keen-slider">
                    {isLoading ? (
                        [1, 2, 3].map((n) => (
                            <div key={n} className="keen-slider__slide">
                                <SkeletonCard />
                            </div>
                        ))
                    ) : (
                        testimonials.map((item, idx) => (
                            <div key={item.id || idx} className="keen-slider__slide">
                                <div className="bg-[#F8F9FA] p-8 lg:p-10 rounded-xl min-h-[380px] flex flex-col justify-between border border-transparent hover:border-gray-200 transition-all m-1 shadow-sm">
                                    <div>
                                        <div className="flex items-center gap-4 mb-8">
                                            <img
                                                src={item.image || item.img || 'https://via.placeholder.com/150'}
                                                alt={item.name}
                                                className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
                                            />
                                            <div>
                                                <h4 className="text-xl font-bold text-gray-800 leading-tight">{item.name}</h4>
                                                <p className="text-[11px] font-semibold text-gray-400 mt-1 uppercase tracking-widest">
                                                    {item.position || item.role}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="h-[1px] bg-gray-200 w-full mb-8"></div>
                                        <p className="text-gray-500 text-[15px] leading-relaxed mb-8 italic">
                                            "{item.review || item.description}"
                                        </p>
                                    </div>
                                    <div className="flex text-lg gap-0.5">
                                        {renderStars(item.rating)}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {!isLoading && loaded && instanceRef.current && testimonials.length > 1 && (
                    <div className="flex justify-center gap-2 mt-10">
                        {Array.from(Array(instanceRef.current.track.details.slides.length).keys()).map((idx) => (
                            <button
                                key={idx}
                                onClick={() => instanceRef.current?.moveToIdx(idx)}
                                className={`h-2.5 rounded-full transition-all duration-300 ${
                                    currentSlide === idx ? "bg-blue-600 w-8" : "bg-gray-300 w-2.5"
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default TestimonialSection;