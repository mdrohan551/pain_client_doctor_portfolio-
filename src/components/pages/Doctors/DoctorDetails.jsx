import React from "react";
import {
  ArrowLeft, Award, CheckCircle, Edit, GraduationCap, Mail,
  Phone, ShieldCheck, Trash, Calendar, Clock, History,
  Building2, Star, Quote
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useDeleteDoctorMutation,
  useGetDoctorDetailsQuery
} from "../../../store/services/doctorsService";
import { SectionLoader } from "../../Common/Loader";

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: currentDoctor, isLoading, error } = useGetDoctorDetailsQuery(id);
  const [deleteDoctor] = useDeleteDoctorMutation();

  // Mapping API Data with Static Data into a single object
  const doctorProfile = currentDoctor ? {
    ...currentDoctor,
    // Use API data if exists, otherwise fallback to static placeholders
    email: currentDoctor.email || "",
    phone: currentDoctor.phone || "",
    experience: currentDoctor.experience || "0",
    patients: currentDoctor.patients || "0",
    rating: currentDoctor.rating || "5",
    verification: currentDoctor.verification || "not found",
    bio: currentDoctor.bio || `not found`,
    createdAtFormatted: new Date(currentDoctor.created_at).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric'
    }),
    updatedAtFormatted: new Date(currentDoctor.updated_at).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric'
    }),
  } : null;

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await deleteDoctor(id).unwrap();
        navigate("/admin/doctors");
      } catch (err) {
        console.error("Failed to delete doctor:", err);
      }
    }
  };

  if (isLoading) return <SectionLoader text="Loading specialist profile..." />;

  if (error || !doctorProfile) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[3rem] border border-gray-100 shadow-sm">
        <GraduationCap className="w-20 h-20 text-gray-100 mb-6" />
        <h2 className="text-2xl font-black text-gray-800 mb-2">Profile Not Found</h2>
        <p className="text-gray-400 text-sm mb-8 text-center max-w-xs">The doctor record you are looking for might have been moved or deleted.</p>
        <Link to="/admin/doctors" className="bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-primary-600 transition-all">
          <ArrowLeft size={18} /> Return to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white p-0 lg:p-4 md:p-8">
      {/* --- Header Section --- */}
      <div className="mb-1 lg:mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-gray-50 pb-10">
        <div className="space-y-4">
          <Link to="/admin/doctors" className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-primary-600 transition-colors flex items-center gap-2">
            <ArrowLeft size={12} /> Admin / Doctors / Profile
          </Link>
          <h1 className="text-xl md:text-6xl font-black text-gray-900 tracking-tighter leading-none">
            {doctorProfile.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <span className="bg-primary-50 text-primary-700 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-primary-100 flex items-center gap-2">
              <GraduationCap size={14} /> {doctorProfile.specialization}
            </span>
            <span className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${doctorProfile.status ? 'text-emerald-600' : 'text-rose-600'}`}>
              <div className={`w-2.5 h-2.5 rounded-full ${doctorProfile.status ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
              {doctorProfile.status ? "System Active" : "System Hidden"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to={`/admin/doctors/update/${id}`} className="flex-1  md:flex-none flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold text-[0.5rem] uppercase tracking-widest hover:bg-primary-600 transition-all shadow-xl shadow-gray-200">
            <Edit size={16} /> Edit Profile
          </Link>
          <button onClick={handleDelete} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-4 bg-rose-50 text-rose-600 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all border border-rose-100">
            <Trash size={16} /> Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        <div className="lg:col-span-4 space-y-8 lg:space-y-10">
          <div className="relative group max-w-[320px] mx-auto lg:max-w-none">
            <div className="absolute inset-0 bg-primary-500/20 rounded-[3rem] lg:rounded-[4rem] rotate-6 scale-95 blur-3xl group-hover:rotate-0 transition-transform duration-700" />
            <div className="relative aspect-square rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden border-[6px] lg:border-[8px] border-white shadow-2xl bg-gray-50">
              <img
                src={doctorProfile.image || `https://ui-avatars.com/api/?name=${doctorProfile.name}&size=600&background=f3f4f6&color=111827`}
                alt={doctorProfile.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </div>

          <div className="bg-gray-50/50 p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] border border-gray-100 space-y-6">
            <h4 className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">System Metadata</h4>
            <div className="space-y-4">
              <MetadataRow icon={Calendar} label="Registered" value={doctorProfile.createdAtFormatted} />
              <MetadataRow icon={Clock} label="Last Updated" value={doctorProfile.updatedAtFormatted} />
              <MetadataRow icon={History} label="Record ID" value={`#${doctorProfile.id}`} isMono />
            </div>
          </div>
        </div>

        {/* --- Right Column: Core Info & Bio --- */}
        <div className="lg:col-span-8 space-y-10 lg:space-y-12">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            <InfoCard icon={Building2} label="Primary Department" value={doctorProfile.department} color="text-blue-500" />
            <InfoCard icon={ShieldCheck} label="Verification" value={doctorProfile.verification} color="text-emerald-500" />
            <InfoCard icon={Mail} label="Contact Email" value={doctorProfile.email} color="text-primary-600" />
            <InfoCard icon={Phone} label="Emergency Line" value={doctorProfile.phone} color="text-rose-500" />
          </div>
          <div className="space-y-6 lg:space-y-8">
            <h3 className="text-gray-900 font-black text-[10px] lg:text-[11px] uppercase tracking-[0.3em] lg:tracking-[0.4em] flex items-center gap-4">
              Performance <span className="hidden sm:inline">Metrics</span> <div className="h-[1px] flex-1 bg-gray-100" />
            </h3>
            <div className="grid grid-cols-3 gap-3 lg:gap-6  ">
              <StatBox
                icon={Award}
                value={doctorProfile.experience ? `${doctorProfile.experience}` : "N/A"}
                label="Experience"
              />
              <StatBox
                icon={CheckCircle}
                value={
                  doctorProfile.patients
                    ? doctorProfile.patients >= 1000
                      ? `${(doctorProfile.patients / 1000).toFixed(1)}k+`
                      : `${doctorProfile.patients}+`
                    : "0+"
                }
                label="Patients"
              />
              <StatBox
                icon={Star}
                value={doctorProfile.rating ? parseFloat(doctorProfile.rating).toFixed(1) : "0.0"}
                label="Rating"
              />
            </div>
          </div>

          {/* Biography Section */}
          <div className="space-y-6 lg:space-y-8">
            <h3 className="text-gray-900 font-black text-[10px] lg:text-[11px] uppercase tracking-[0.3em] lg:tracking-[0.4em] flex items-center gap-4">
              Biography <div className="h-[1px] flex-1 bg-gray-100" />
            </h3>
            <div className="relative bg-gray-50/30 p-6 lg:p-10 rounded-[2rem] lg:rounded-[3rem] border border-gray-100 group">
              <Quote className="absolute -top-3 -left-3 w-12 h-12 lg:w-20 lg:h-20 text-gray-100/80 group-hover:scale-110 transition-transform" />
              <p className="relative text-gray-600 leading-relaxed text-sm lg:text-base font-medium italic">
                "{doctorProfile.bio}"
              </p>
              <div className="mt-6 lg:mt-8 flex items-center gap-4">
                <div className="h-1 w-12 lg:w-16 bg-primary-600 rounded-full" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Credentials & Background</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Sub-components for Cleanliness ---

const InfoCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white p-7 rounded-3xl border border-gray-100 hover:border-primary-200 hover:shadow-lg hover:shadow-gray-50 transition-all flex items-center gap-6">
    <div className={`w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center ${color} shadow-inner`}>
      <Icon size={24} />
    </div>
    <div className="min-w-0">
      <p className="text-[9px] font-black uppercase tracking-[0.15em] text-gray-400 mb-1">{label}</p>
      <p className="text-gray-900 font-bold text-base truncate">{value}</p>
    </div>
  </div>
);

const StatBox = ({ icon: Icon, value, label }) => (
  <div className="text-center p-8 rounded-[2.5rem] bg-white border border-gray-100 hover:shadow-2xl hover:shadow-primary-100/20 transition-all group">
    <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6 text-primary-600" />
    </div>
    <p className="text-xl lg:text-2xl font-black text-gray-900 leading-none">{value}</p>
    <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mt-3">{label}</p>
  </div>
);

const MetadataRow = ({ icon: Icon, label, value, isMono = false }) => (
  <div className="flex items-center justify-between text-[13px]">
    <span className="text-gray-500 flex items-center gap-2.5">
      <Icon size={16} className="text-gray-400" /> {label}
    </span>
    <span className={`${isMono ? 'font-mono text-primary-600' : 'text-gray-800'} font-bold`}>
      {value}
    </span>
  </div>
);

export default DoctorDetails;