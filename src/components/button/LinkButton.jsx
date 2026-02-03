import { ArrowRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const LinkButton = ({ text, link }) => {
    return (

        <Link to={`${link}`}
            className="hidden md:flex items-center gap-4 bg-secondary-900  text-white pl-7 pr-1.5 py-1.5 rounded-full hover:bg-primary-500 transition-all group overflow-hidden"
        >
            <span className="font-bold text-[15px]">{text}</span>
            <div className="bg-white text-black hover:bg-primary-500 w-9 h-9 rounded-full flex items-center justify-center relative overflow-hidden">
                <ArrowRight size={18} strokeWidth={3} className="transition-transform duration-300 transform group-hover:translate-x-10" />
                <ArrowRight size={18} strokeWidth={3} className="absolute -translate-x-10 transition-transform duration-300 transform group-hover:translate-x-0" />
            </div>
        </Link>
    )
}

export default LinkButton