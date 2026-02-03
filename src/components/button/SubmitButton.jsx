import React from 'react';
import { ArrowRight } from 'lucide-react';

const SubmitButton = ({ text = "Book Appointment Now", onClick, type = "button" }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`flex items-center gap-4 bg-secondary-900 text-white pl-6 lg:pl-8 pr-2 py-2 rounded-full cursor-pointer hover:bg-primary-500 transition-all group overflow-hidden mb-5 lg:mb-12 `}
        >
            <span className="font-bold text-[14px] lg:text-[16px]">{text}</span>

            <div className="bg-white text-secondary-900 w-9 h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center relative overflow-hidden">
                
                <ArrowRight
                    size={20}
                    strokeWidth={3}
                    className="transition-transform duration-300 transform group-hover:translate-x-10"
                />
                <ArrowRight
                    size={20}
                    strokeWidth={3}
                    className="absolute -translate-x-10 transition-transform duration-300 transform group-hover:translate-x-0"
                />
            </div>
        </button>
    );
};

export default SubmitButton;