import { ArrowLeft, GraduationCap, Calendar, Star, Building2, Clock, Quote, ShieldCheck, Award, CheckCircle, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { useGetDoctorDetailsQuery } from "../../../store/services/doctorsService";
import AppointmentForm from "../../Appointment/AppointmentForm";
import Loader from "../../Common/Loader";
import { useSeo } from "../../SEO/useSeo";

const DoctorDetailsPage = () => {
  const { id } = useParams();
  const { data: doctor, isLoading } = useGetDoctorDetailsQuery(id);
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const profile = doctor ? {
    ...doctor,
    email: doctor.email || "Not available",
    phone: doctor.phone || "Not available",
    verification: doctor.verification || "Not Verified",
    bio: doctor.bio || `No biography available for Dr. ${doctor.name} at the moment.`,
    experience: doctor.experience || "0 ",
    patients: doctor.patients || "0",
    rating: doctor.rating || "0",
  } : null;

  useSeo(
    profile ? `${profile.name} | ${profile.specialization}` : "Specialist Profile",
    `Consult with ${profile?.name}, a specialist in ${profile?.specialization || profile?.department}.`,
    `${profile?.name}, ${profile?.specialization}, ${profile?.department}, doctor profile`,
    profile?.image
  );

  if (isLoading) return <div className="min-h-screen bg-white flex items-center justify-center"><Loader size="lg" showBranding text="Loading specialist profile..." /></div>;

  if (!profile) return (
    <div className="min-h-screen bg-[#F8FAFB] flex items-center justify-center text-center p-6">
      <div className="bg-white p-12 rounded-[3rem] border border-gray-100 max-w-md">
        <h2 className="text-3xl font-black text-secondary-900 mb-4 tracking-tighter">Specialist Not Found</h2>
        <NavLink to="/doctors" className="inline-flex items-center gap-2 bg-primary-500 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-primary-600 transition-all">
          <ArrowLeft size={16} /> Back to Directory
        </NavLink>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-6 pt-36 pb-24">
        <div className="mb-16">
          <NavLink to="/doctors" className="group inline-flex items-center gap-2 text-gray-400 font-bold text-[10px] uppercase tracking-[0.3em] hover:text-primary-500 transition-all mb-8">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Medical Specialists Board
          </NavLink>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary-500 mb-2">
                <Star size={16} className="fill-current" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Verified Specialist</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-secondary-900 tracking-tighter leading-[0.9]">{profile.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-primary-50 text-primary-600 px-4 py-1.5 rounded-full border border-primary-100">
                  <GraduationCap className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{profile.specialization}</span>
                </div>
              </div>
            </div>

            <div className={`self-start px-6 py-3 rounded-2xl flex items-center gap-3 border backdrop-blur-sm ${profile.status ? 'bg-primary-50/50 border-primary-100 text-primary-700' : 'bg-rose-50/50 border-rose-100 text-rose-700'}`}>
              <div className={`w-2.5 h-2.5 rounded-full ${profile.status ? 'bg-primary-500 animate-pulse' : 'bg-rose-500'}`} />
              <span className="text-[10px] font-black uppercase tracking-widest leading-none">{profile.status ? "Available for Consultation" : "Currently Offline"}</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-10">
            <div className="relative group">
              <div className="absolute inset-0  transition-colors" />
              <div className="relative aspect-[4/5] rounded-4xl overflow-hidden bg-white border-8 border-white ">
                <img
                  src={profile.image}
                  alt={profile.name}
                  className="w-xl h-md object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
            </div>
            <div className="bg-gray-50/50 p-8 rounded-[2.5rem] border border-gray-100 space-y-6">
              <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">Clinical Impact</h4>
              <div className="grid grid-cols-1 gap-4">
                <StatRow
                  icon={Award}
                  label="Experience"
                  value={profile.experience ? `${profile.experience} Years` : "N/A"}
                />
                <StatRow
                  icon={CheckCircle}
                  label="Total Patients"
                  value={
                    profile.patients
                      ? profile.patients >= 1000
                        ? `${(profile.patients / 1000).toFixed(1)}k+`
                        : `${profile.patients}+`
                      : "0+"
                  }
                />
                <StatRow
                  icon={Star}
                  label="Expert Rating"
                  value={`${profile.rating ? parseFloat(profile.rating).toFixed(1) : "0.0"}/5.0`}
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-12">
            <div className="grid md:grid-cols-2 gap-6">
              <InfoBox icon={Building2} label="Primary Department" value={profile.department} iconColor="text-blue-500" bgColor="bg-blue-50" />
              <InfoBox icon={ShieldCheck} label="Verification" value={profile.verification} iconColor="text-emerald-500" bgColor="bg-emerald-50" />
              <InfoBox icon={Mail} label="Contact Email" value={profile.email} iconColor="text-primary-500" bgColor="bg-primary-50" />
              <InfoBox icon={Phone} label="Emergency Line" value={profile.phone} iconColor="text-rose-500" bgColor="bg-rose-50" />
            </div>

            {/* Biography Section */}
            <div className="space-y-6">
              <h3 className="text-secondary-900 font-black text-[11px] uppercase tracking-[0.4em] flex items-center gap-4">
                Professional Biography <div className="h-[1px] flex-1 bg-gray-100" />
              </h3>
              <div className="relative bg-gray-50/30 p-10 rounded-[3rem] border border-gray-100 group">
                <Quote className="absolute -top-4 -left-4 w-16 h-16 text-gray-100" />
                <p className="relative text-gray-600 leading-relaxed text-base italic font-medium">
                  "{profile.bio}"
                </p>
              </div>
            </div>

            {/* Booking Box */}
            <div className="relative bg-secondary-900 rounded-xl p-10 md:p-14 overflow-hidden shadow-2xl shadow-secondary-900/20 f">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px] -mr-32 -mt-32" />
              <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left justify-between gap-10">
                <div className="space-y-4">
                  <h4 className="text-white text-3xl font-normal md:text-5xl tracking-tighter leading-tight">Book- Appointment</h4>
                  <p className="text-white/40 text-sm font-medium italic">Consultation for {profile.specialization}.</p>
                </div>
                <button
                  onClick={() => setAppointmentModalOpen(true)}
                  disabled={!profile.status}
                  className={`w-full lg:w-auto px-12 py-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 active:scale-95 ${profile.status
                    ? 'bg-primary-500 cursor-pointer text-white hover:bg-white hover:text-secondary-900'
                    : 'bg-gray-700 cursor-not-allowed text-gray-400'
                    }`}
                >
                  <Calendar className="w-5 h-5" /> {profile.status ? "Book Your Slot Now" : "Currently Unavailable"}
                </button>
              </div>
            </div>

            {/* Footer Meta */}
            <div className="flex items-center gap-6 text-gray-400 pt-4 border-t border-gray-50">
              <div className="flex items-center gap-2">
                <Clock size={12} />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Last Updated: {new Date(profile.updated_at).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <AppointmentForm isOpen={appointmentModalOpen} onClose={() => setAppointmentModalOpen(false)} preSelectedDoctorId={profile.id} />
    </div>
  );
};
const InfoBox = ({ icon: Icon, label, value, iconColor, bgColor }) => (
  <div className="bg-white p-7 rounded-[2rem] border border-gray-100 hover:border-primary-200 transition-all flex items-center gap-5 group">
    <div className={`w-14 h-14 ${bgColor} ${iconColor} rounded-2xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform`}>
      <Icon size={24} />
    </div>
    <div className="min-w-0">
      <p className="text-gray-400 text-[9px] font-black uppercase tracking-[0.15em] mb-1">{label}</p>
      <p className="text-secondary-900 font-bold text-base truncate">{value}</p>
    </div>
  </div>
);

const StatRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
    <div className="flex items-center gap-3">
      <Icon size={16} className="text-primary-500" />
      <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </div>
    <span className="text-secondary-900 font-black text-sm">{value}</span>
  </div>
);

export default DoctorDetailsPage;