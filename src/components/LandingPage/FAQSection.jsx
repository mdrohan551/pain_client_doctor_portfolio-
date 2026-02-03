import React, { useState } from 'react';
import { useGetAllFAQsQuery } from '../../store/services/faqService';

const FAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const { data: faqData, isLoading } = useGetAllFAQsQuery({
        query: 'all',
        status: true 
    });

    // Smart Fix: Always ensure faqs is an array
    const faqs = faqData?.getAllFaqs || [];

    return (
        <section className="py-0 lg:py-5 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                        FAQ
                    </span>
                    <h2 className="text-xl font-medium md:text-5xl text-gray-800 leading-tight">
                        We Provide <span className='text-primary-500'>Best</span> Service Our <br /> Patients
                    </h2>
                </div>

                <div className="border-t border-gray-200">
                    {/* Handle Loading State properly */}
                    {isLoading ? (
                        <div className="py-10 text-center text-slate-400 font-bold animate-pulse">
                            Loading FAQs...
                        </div>
                    ) : (
                        faqs.map((faq, index) => (
                            <div key={index} className="border-b border-gray-200">
                                <button
                                    className="w-full flex justify-between items-center py-8 text-left transition-colors group cursor-pointer"
                                    onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                >
                                    <span className="text-xl md:text-2xl font-bold text-gray-800 pr-8">
                                        {faq.question}
                                    </span>

                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                                        activeIndex === index ? 'bg-blue-600 text-white' : 'bg-[#1D1D1D] text-white'
                                    }`}>
                                        <span className="text-2xl font-light">
                                            {activeIndex === index ? '−' : '+'}
                                        </span>
                                    </div>
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                    activeIndex === index ? 'max-h-[500px] pb-8' : 'max-h-0'
                                }`}>
                                    <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-3xl">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}

                    {/* Show message if no FAQs found */}
                    {!isLoading && faqs.length === 0 && (
                        <div className="py-10 text-center text-gray-400">
                            No questions found.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;