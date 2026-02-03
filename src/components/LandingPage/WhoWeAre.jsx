import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import LinkButton from "../button/LinkButton";

const WhoWeAre = ({settings}) => {

    const points = [
        "Expert Advice Idea Planner",
        "Make Your Smile Beautiful",
    ];

    return (
        <section className="py-2 lg:py-24 px-5 lg:px-10  container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                {/* Left Side: Images Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative"
                >
                    <div className="rounded-[30px] overflow-hidden w-full lg:w-[80%] aspect-[4/5] shadow-lg">
                        <img
                            src="/images/whower.webp"
                            alt="Doctor smiling"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="hidden lg:block absolute -bottom-10 lg:right-4 w-[55%] aspect-square rounded-[30px] overflow-hidden shadow-2xl ">
                        <img
                            src="/images/whower2.png"
                            alt="Patient treatment"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>

                {/* Right Side: Content Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="flex flex-col items-start text-left"
                >
                    <span className="bg-primary-500 text-white text-xs font-bold uppercase px-4 py-1.5 rounded-full mb-6 tracking-wider">
                        Who We Are
                    </span>

                    <h2 className="text-3xl lg:text-6xl font-medium text-secondary-900 leading-tight tracking-tight mb-2 lg:mb-6">
                        Why Our Dental Care Is Preferred
                    </h2>

                    <p className="text-secondary-500 text-base lg:text-lg leading-relaxed mb-10 max-w-xl">
                        The energy you use varies by business type, but simple steps can help save energy regardless of your industry. Start making smart changes today!
                    </p>

                    <ul className="space-y-2 md:space-y-5 mb-2 lg:mb-12">
                        {points.map((point, index) => (
                            <motion.li 
                                key={index} 
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + (index * 0.1) }}
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center text-white shrink-0">
                                    <Check size={14} strokeWidth={4} />
                                </div>
                                <span className="text-secondary-900 font-bold text-lg lg:text-xl">
                                    {point}
                                </span>
                            </motion.li>
                        ))}
                    </ul>

                    <div className="w-full h-px bg-gray-100 mb-3 md:mb-8"></div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 w-full">
                        <div className="flex flex-col">
                            <span className="text-secondary-500 text-sm mb-1">Have Questions?</span>
                            <a href={`tel:${settings?.phone}`} className="text-secondary-900 font-bold text-lg lg:text-xl hover:text-primary-500 transition-colors">
                                {settings?.phone || "+1 (246) 333-0089"}
                            </a>
                        </div>

                      <LinkButton text="Read more" link="/pages/about-us" />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default WhoWeAre;