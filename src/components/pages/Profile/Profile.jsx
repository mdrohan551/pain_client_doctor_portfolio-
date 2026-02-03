import { FaEdit, FaFacebook, FaLinkedin, FaInstagram, FaRegBuilding, FaGlobe } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { MdOutlineBusinessCenter } from "react-icons/md";
import { Link } from "react-router-dom";
import { useGetSettingsQuery } from "../../../store/services/settingsService";
import { SectionLoader } from "../../Common/Loader";

const Profile = () => {
  const { data, isLoading, error } = useGetSettingsQuery();
  const settings = data?.data || data?.settings || {};

  if (isLoading) {
    return <SectionLoader text="Loading profile..." />;
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg m-4 md:m-6 border border-red-100 shadow-sm text-sm md:text-base">
        {error?.data?.message || error?.message || "Failed to fetch profile"}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-0  md:p-8">
      <div className="max-w-full mx-auto">
        {/* Header - Responsive stack */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">Profile</h1>
            <p className="text-sm md:text-base text-slate-500 font-medium">Organization profile information</p>
          </div>
          <Link
            to="/admin/settings/update"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-100 font-bold"
          >
            <FaEdit size={18} />
            Edit Profile
          </Link>
        </div>

        {/* Hero Section / Banner - Responsive padding and font size */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-10 mb-8 shadow-xl shadow-primary-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full -mr-16 md:-mr-20 -mt-16 md:-mt-20 blur-3xl"></div>
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 relative z-10">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl md:rounded-3xl bg-white p-2 shadow-2xl flex items-center justify-center overflow-hidden border-4 border-white/20 shrink-0">
              {settings.logo ? (
                <img
                  src={settings.logo}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-primary-600 text-4xl md:text-5xl font-black">
                  {settings.site_name?.charAt(0) || "H"}
                </span>
              )}
            </div>
            <div className="flex-1 text-center md:text-left text-white min-w-0">
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-black mb-3 md:mb-4 tracking-tight break-words">
                {settings.site_name || "Organization Name"}
              </h1>
              <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
                <span className="bg-secondary-500 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold shadow-lg shadow-secondary-900/20">
                  ID: #{settings.id}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-2 bg-white rounded-[1.5rem] md:rounded-[2rem] p-2 md:p-8 border border-slate-100 shadow-sm">
            <h2 className="text-lg md:text-xl font-black text-slate-800 mb-6 md:mb-8 flex items-center gap-3">
              <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                <HiOutlineMail size={22} className="md:w-6 md:h-6" />
              </div>
              Contact Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="flex items-center gap-4 p-4 md:p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary-200 transition-all">
                <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl bg-white flex items-center justify-center text-primary-600 shadow-sm group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <HiOutlinePhone size={20} className="md:w-6 md:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[0.6rem] md:text-[10px] uppercase tracking-widest text-slate-400 font-black mb-0.5 md:mb-1">Phone Number</div>
                  <a href={`tel:${settings.phone}`} className="text-slate-800 font-bold text-[0.7rem] md:text-lg hover:text-primary-600 transition-colors block truncate">
                    {settings.phone || "Not Provided"}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 md:p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary-200 transition-all">
                <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl bg-white flex items-center justify-center text-primary-600 shadow-sm group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <HiOutlineMail size={20} className="md:w-6 md:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[0.6rem] md:text-[10px] uppercase tracking-widest text-slate-400 font-black mb-0.5 md:mb-1">Email Address</div>
                  <a href={`mailto:${settings.email}`} className="text-slate-800 font-bold text-[0.7rem] md:text-lg hover:text-primary-600 transition-colors block truncate">
                    {settings.email || "Not Provided"}
                  </a>
                </div>
              </div>

              <div className="md:col-span-2 flex items-start md:items-center gap-4 p-4 md:p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary-200 transition-all">
                <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl bg-white flex items-center justify-center text-primary-600 shadow-sm group-hover:bg-primary-600 group-hover:text-white transition-all mt-1 md:mt-0">
                  <HiOutlineLocationMarker size={20} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <div className="text-[0.6rem] md:text-[10px] uppercase tracking-widest text-slate-400 font-black mb-0.5 md:mb-1">Location Address</div>
                  <p className="text-slate-800 font-bold text-[0.7rem] md:text-lg italic leading-tight md:leading-normal">
                    {settings.address || "No address found"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 border border-slate-100 shadow-sm">
            <h2 className="text-lg md:text-xl font-black text-slate-800 mb-6 md:mb-8 flex items-center gap-3">
              <div className="p-2 bg-secondary-100 rounded-lg text-secondary-600">
                <FaGlobe size={20} className="md:w-[22px] md:h-[22px]" />
              </div>
              Connect With Us
            </h2>

            <div className="space-y-3 md:space-y-4">
              {settings.facebook_link && (
                <SocialLink 
                  href={settings.facebook_link} 
                  icon={<FaFacebook size={18} />} 
                  label="Facebook" 
                  bgColor="bg-[#1877F2]" 
                />
              )}

              {settings.instagram_link && (
                <SocialLink 
                  href={settings.instagram_link} 
                  icon={<FaInstagram size={18} />} 
                  label="Instagram" 
                  bgColor="bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]" 
                />
              )}

              {settings.linkedin_link && (
                <SocialLink 
                  href={settings.linkedin_link} 
                  icon={<FaLinkedin size={18} />} 
                  label="LinkedIn" 
                  bgColor="bg-[#0A66C2]" 
                />
              )}
              
              {!settings.facebook_link && !settings.instagram_link && !settings.linkedin_link && (
                <div className="text-slate-400 text-xs md:text-sm italic text-center py-10 md:py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  No social links added
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SocialLink = ({ href, icon, label, bgColor }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="flex items-center justify-between p-3.5 md:p-4 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-slate-100 group"
  >
    <div className="flex items-center gap-3 md:gap-4">
      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full ${bgColor} flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <span className="font-bold text-sm md:text-base text-slate-700">{label}</span>
    </div>
    <div className="text-[10px] text-primary-600 font-black uppercase tracking-widest group-hover:translate-x-1 transition-transform">Visit</div>
  </a>
);

export default Profile;