import { CheckCircle, Mail, MapPin, Phone, Send, MessageSquare } from "lucide-react";
import { useState, useEffect, useRef } from "react"; 
import { useLocation } from "react-router-dom";
import { useAddContactMutation } from "../../../store/services/contactsService";
import { useGetSettingsQuery } from "../../../store/services/settingsService";
import AppointmentForm from "../../Appointment/AppointmentForm";
import { Spinner } from "../../Common/Loader";
import { motion, AnimatePresence } from "framer-motion";

const ContactPage = () => {
  const location = useLocation();
  const formRef = useRef(null); 

  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [addContact, { isLoading, isSuccess }] = useAddContactMutation();
  const [touched, setTouched] = useState({});
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);

  const { data: settingsData } = useGetSettingsQuery();
  const settings = settingsData?.data || {};

  useEffect(() => {
    if (location.state?.email) {
      setForm((prev) => ({ ...prev, email: location.state.email }));
      const timer = setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => setTouched((prev) => ({ ...prev, [e.target.name]: true }));

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Required";
    if (!form.email.trim()) errors.email = "Required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errors.email = "Invalid email";
    if (!form.phone.trim()) errors.phone = "Required";
    if (!form.subject.trim()) errors.subject = "Required";
    if (!form.message.trim()) errors.message = "Required";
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
    } catch {
      console.log("Failed to send contact message");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 md:pt-35 pb-5 lg:pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-slate-50/50 rounded-b-[10rem] -z-10" />
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full mb-8">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              <span className="text-primary-600 font-black text-[10px] uppercase tracking-[0.3em]">Direct Communication</span>
            </div>
            <h1 className="text-xl md:text-8xl font-black text-secondary-900 tracking-tighter leading-tight">
              We’re here to <span className="text-primary-500 italic">listen.</span>
            </h1>
            <p className="mt-2 lg:mt-8 text-gray-500 text-sm md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              Have questions about our eye care services or need medical assistance? Reach out and our specialists will guide you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT AREA --- */}
      <section className="container mx-auto px-2 lg:px-6 pb-3 md:pb-30 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* LEFT: CONTACT INFO */}
            <div className="lg:col-span-5 space-y-10">
              <div className="grid gap-6">
                {[
                  { icon: Phone, label: "Call for help", val: settings?.phone || "+880 123-456" },
                  { icon: Mail, label: "Send email", val: settings?.email || "care@vision.com" },
                  { icon: MapPin, label: "Visit clinic", val: settings?.address || "Dhaka, Bangladesh" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 p-4 rounded-3xl hover:bg-slate-50 transition-colors group">
                    <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      <item.icon size={20} className="text-secondary-900" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{item.label}</p>
                      <p className="text-secondary-900 font-bold text-[0.8rem] lg:text-sm">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: CLEAN FORM */}
            <div className="lg:col-span-7" ref={formRef}> {/* Ref যুক্ত করা হলো */}
              <div className="rounded-[3rem] p-3 lg:p-8 md:p-12 shadow-[0_40px_80px_rgba(0,0,0,0.06)] border border-slate-50 bg-white">
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                      <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={40} />
                      </div>
                      <h3 className="text-3xl font-black text-secondary-900 mb-2">Message Sent!</h3>
                      <p className="text-gray-400 font-medium mb-8">We will get back to you very soon.</p>
                      <button onClick={() => window.location.reload()} className="px-8 py-3 bg-secondary-900 text-white rounded-full font-bold text-xs uppercase tracking-widest cursor-pointer">Send New</button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="flex items-center gap-3 mb-4">
                        <MessageSquare className="text-primary-500" size={20} />
                        <h3 className="text-2xl font-black text-secondary-900">Drop us a line</h3>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-secondary-900/30 ml-1">Full Name</label>
                          <input
                            name="name" value={form.name} onChange={handleChange} onBlur={handleBlur}
                            className={`w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 transition-all outline-none font-bold text-sm ${errors.name && touched.name ? "border-rose-300" : "border-transparent focus:border-primary-500 focus:bg-white"}`}
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-secondary-900/30 ml-1">Email Address</label>
                          <input
                            name="email" value={form.email} onChange={handleChange} onBlur={handleBlur}
                            className={`w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 transition-all outline-none font-bold text-sm ${errors.email && touched.email ? "border-rose-300" : "border-transparent focus:border-primary-500 focus:bg-white"}`}
                            placeholder="hello@example.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-secondary-900/30 ml-1">Phone Number</label>
                          <input
                            name="phone" value={form.phone} onChange={handleChange} onBlur={handleBlur}
                            className={`w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 transition-all outline-none font-bold text-sm ${errors.phone && touched.phone ? "border-rose-300" : "border-transparent focus:border-primary-500 focus:bg-white"}`}
                            placeholder="01711223344"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-secondary-900/30 ml-1">Subject</label>
                          <input
                            name="subject" value={form.subject} onChange={handleChange} onBlur={handleBlur}
                            className={`w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 transition-all outline-none font-bold text-sm ${errors.subject && touched.subject ? "border-rose-300" : "border-transparent focus:border-primary-500 focus:bg-white"}`}
                            placeholder="Service Inquiry"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-secondary-900/30 ml-1">Your Message</label>
                        <textarea
                          name="message" value={form.message} onChange={handleChange} onBlur={handleBlur} rows={4}
                          className={`w-full px-6 py-4 rounded-3xl bg-slate-50 border-2 transition-all outline-none font-bold text-sm resize-none ${errors.message && touched.message ? "border-rose-300" : "border-transparent focus:border-primary-500 focus:bg-white"}`}
                          placeholder="How can we help you?"
                        />
                      </div>

                      <button
                        type="submit" disabled={isLoading}
                        className="w-full py-5 cursor-pointer bg-secondary-900 text-white rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-primary-500 transition-all shadow-xl active:scale-[0.98]"
                      >
                        {isLoading ? <Spinner size={18} /> : (
                          <>Send Message <Send size={14} /></>
                        )}
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
      <AppointmentForm isOpen={appointmentModalOpen} onClose={() => setAppointmentModalOpen(false)} />
    </div>
  );
};

export default ContactPage;