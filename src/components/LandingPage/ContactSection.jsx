import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Phone, Mail, ArrowRight } from 'lucide-react';

import { useAddContactMutation } from '../../store/services/contactsService';
import { useGetSettingsQuery } from '../../store/services/settingsService';
import { Spinner } from '../Common/Loader';

const ContactSection = () => {

    const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
    const [addContact, { isLoading, isSuccess }] = useAddContactMutation();
    const [touched, setTouched] = useState({});
    const { data: settings } = useGetSettingsQuery();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleBlur = (e) => setTouched((prev) => ({ ...prev, [e.target.name]: true }));

    const validate = () => {
        const errors = {};
        if (!form.name.trim()) errors.name = "Name is required";
        if (!form.email.trim()) errors.email = "Email is required";
        else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errors.email = "Invalid email";
     
        if (!form.phone.trim()) errors.phone = "Phone is required";
        if (!form.subject.trim()) errors.subject = "Subject is required";
        
        if (!form.message.trim()) errors.message = "Message is required";
        return errors;
    };

    const errors = validate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setTouched({ name: true, email: true, phone: true, subject: true, message: true });
        if (Object.keys(errors).length > 0) return;

        try {
            await addContact(form).unwrap();
            setForm({ name: "", email: "", phone: "", subject: "", message: "" });
            setTouched({});
        } catch (err) {
            console.error("Failed to send:", err);
        }
    };

    return (
        <section className="py-10 lg:py-20 bg-[#F8FAFC] overflow-hidden ">
            <div className="container mx-auto px-4 lg:px-8">

                {/* Header Section */}
                <div className="mb-5 lg:mb-16 text-center lg:text-left">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-primary-600 font-bold tracking-[0.3em] text-xs uppercase bg-primary-50 px-4 py-2 rounded-full"
                    >
                        Contact Us
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl md:text-6xl font-black text-slate-900 mt-2 lg:mt-6 tracking-tight"
                    >
                        Let's start a <span className="text-primary-500">conversation.</span>
                    </motion.h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 items-stretch">

                    {/* Left Side Info */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="lg:w-1/2 w-full relative group"
                    >
                        <div className="h-[500px] lg:h-full rounded-[40px] overflow-hidden shadow-2xl relative">
                            <img
                                src="/images/tuchC.webp"
                                alt="Contact Us"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                            <div className="absolute bottom-2 left-8 right-8 backdrop-blur-xl bg-white/10 border border-white/20 py-2 px-5 rounded-[2rem] text-white">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 group/item">
                                        <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center group-hover/item:scale-110 transition-transform">
                                            <Phone size={18} />
                                        </div>
                                        <span className="font-bold text-[0.8rem] lg:text-lg"> <a href={`tel:${settings?.phone || "+880 123-456"}`}>{settings?.phone || "+880 123-456"}</a></span>
                                    </div>
                                    <div className="flex items-center gap-2 group/item">
                                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover/item:scale-110 transition-transform">
                                            <Mail size={18} />
                                        </div>
                                        <span className="font-bold text-[0.8rem] lg:text-lg"> <a href={`mailto:${settings?.email || "care@vision.com"}`}>{settings?.email || "care@vision.com"}</a></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Smart Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="lg:w-1/2 w-full bg-white rounded-[40px] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100"
                    >
                        <AnimatePresence mode="wait">
                            {isSuccess ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center"
                                >
                                    <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
                                        <CheckCircle size={48} className="text-green-500" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                                    <p className="text-slate-500 mb-8">We'll get back to you within 24 hours.</p>
                                    <button
                                        onClick={() => window.location.reload()}
                                        className="px-8 cursor-pointer py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-primary-600 transition-all"
                                    >
                                        Send Another
                                    </button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Name Field */}
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Your Name</label>
                                            <input
                                                name="name" value={form.name} onChange={handleChange} onBlur={handleBlur}
                                                type="text" placeholder="John Doe"
                                                className={`w-full bg-slate-50 border-2 p-5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/5 transition-all ${touched.name && errors.name ? 'border-rose-200' : 'border-transparent focus:border-primary-500/20'}`}
                                            />
                                        </div>

                                        {/* Email Field */}
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                                            <input
                                                name="email" value={form.email} onChange={handleChange} onBlur={handleBlur}
                                                type="email" placeholder="hello@example.com"
                                                className={`w-full bg-slate-50 border-2 p-5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/5 transition-all ${touched.email && errors.email ? 'border-rose-200' : 'border-transparent focus:border-primary-500/20'}`}
                                            />
                                        </div>

                                       
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Phone Number</label>
                                            <input
                                                name="phone" value={form.phone} onChange={handleChange} onBlur={handleBlur}
                                                type="text" placeholder="017xxxxxxxx"
                                                className={`w-full bg-slate-50 border-2 p-5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/5 transition-all ${touched.phone && errors.phone ? 'border-rose-200' : 'border-transparent focus:border-primary-500/20'}`}
                                            />
                                        </div>

                                     
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Subject</label>
                                            <input
                                                name="subject" value={form.subject} onChange={handleChange} onBlur={handleBlur}
                                                type="text" placeholder="Service Inquiry"
                                                className={`w-full bg-slate-50 border-2 p-5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/5 transition-all ${touched.subject && errors.subject ? 'border-rose-200' : 'border-transparent focus:border-primary-500/20'}`}
                                            />
                                        </div>
                                    </div>

                                    {/* Message Field */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Message</label>
                                        <textarea
                                            name="message" value={form.message} onChange={handleChange} onBlur={handleBlur}
                                            rows="4" placeholder="Tell us about your project..."
                                            className={`w-full bg-slate-50 border-2 p-6 rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-primary-500/5 transition-all resize-none ${touched.message && errors.message ? 'border-rose-200' : 'border-transparent focus:border-primary-500/20'}`}
                                        ></textarea>
                                    </div>

                                    <div className="pt-4">
                                        {isLoading ? (
                                            <div className="flex justify-center py-4 bg-slate-100 rounded-2xl"><Spinner size={24} color="#3b82f6" /></div>
                                        ) : (
                                            <button
                                                type="submit"
                                                className="w-full cursor-pointer bg-primary-600 hover:bg-primary-700 text-white font-bold py-6 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-[0_10px_30px_rgba(59,130,246,0.3)] active:scale-95"
                                            >
                                                Send Message <ArrowRight size={20} />
                                            </button>
                                        )}
                                    </div>
                                </form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default ContactSection;