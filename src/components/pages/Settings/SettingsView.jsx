import { FaEdit, FaFacebook, FaLinkedin, FaInstagram, FaRegBuilding } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { MdOutlineSettings, MdUpdate } from "react-icons/md";
import { Link } from "react-router-dom";
import { useGetSettingsQuery } from "../../../store/services/settingsService";
import { SectionLoader } from "../../Common/Loader";

const SettingsView = () => {
  const { data, isLoading, error } = useGetSettingsQuery();
  const settings = data?.data || data?.settings || {};

  if (isLoading) return <SectionLoader text="Loading site configurations..." />;

  if (error) {
    return (
      <div className="m-4 md:m-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg shadow-sm font-medium">
        {error?.data?.message || "Error fetching settings. Please try again later."}
      </div>
    );
  }

  return (
    <div className="max-w-full min-h-screen bg-slate-50 p-4 sm:p-6 md:p-10">
      {/* Top Header - Fixed for Mobile */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-10 gap-6">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="p-2.5 md:p-3 bg-primary-600 rounded-xl md:rounded-2xl shadow-lg shadow-primary-100 text-white">
            <MdOutlineSettings size={28} className="md:w-8 md:h-8" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight leading-tight">System Settings</h1>
            <p className="text-xs md:text-sm text-slate-500 font-medium tracking-wide">Manage global variables</p>
          </div>
        </div>
        <Link
          to="/admin/settings/update"
          className="w-full md:w-auto group flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all duration-300 font-bold shadow-lg shadow-primary-100"
        >
          <FaEdit className="group-hover:rotate-12 transition-transform" />
          Edit Settings
        </Link>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8">
        {/* Brand & Identity Card */}
        <div className="xl:col-span-4 flex flex-col gap-6">
          <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col items-center">
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl md:rounded-3xl bg-slate-50 border-2 border-slate-100 p-2 flex items-center justify-center overflow-hidden shadow-inner">
                {settings.logo ? (
                  <img src={settings.logo} alt="Site Logo" className="w-full h-full object-contain" />
                ) : (
                  <FaRegBuilding size={40} className="text-primary-100 md:w-12 md:h-12" />
                )}
              </div>
            </div>
            
            <h2 className="mt-4 md:mt-6 text-xl md:text-2xl font-black text-slate-900 text-center">{settings.site_name || "Enterprise"}</h2>
            <span className="mt-2 px-4 py-1 bg-primary-100 text-primary-600 rounded-full text-[9px] md:text-[10px] font-black tracking-widest uppercase">
              UID: {settings.id}
            </span>

            <div className="grid grid-cols-3 gap-3 md:gap-4 mt-6 md:mt-8 w-full pt-6 md:pt-8 border-t border-slate-50">
              <SocialIcon color="hover:text-[#1877F2]" href={settings.facebook_link} icon={<FaFacebook size={20} />} />
              <SocialIcon color="hover:text-[#E4405F]" href={settings.instagram_link} icon={<FaInstagram size={20} />} />
              <SocialIcon color="hover:text-[#0A66C2]" href={settings.linkedin_link} icon={<FaLinkedin size={20} />} />
            </div>
          </div>
        </div>

        {/* Info Grid Card */}
        <div className="xl:col-span-8 bg-white rounded-[1.5rem] md:rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col">
          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 flex-grow">
            {/* Contact Section */}
            <div className="space-y-6 md:space-y-8">
              <SectionHeader title="Contact Channels" />
              <div className="space-y-6">
                <InfoBlock 
                  icon={<HiOutlinePhone className="text-primary-600" size={22} />} 
                  label="Direct Hotline" 
                  value={settings.phone} 
                />
                <InfoBlock 
                  icon={<HiOutlineMail className="text-primary-600" size={22} />} 
                  label="Official Email" 
                  value={settings.email} 
                />
              </div>
            </div>

            {/* Address Section */}
            <div className="space-y-6 md:space-y-8">
              <SectionHeader title="Physical Presence" />
              <InfoBlock 
                icon={<HiOutlineLocationMarker className="text-primary-600" size={22} />} 
                label="Headquarters" 
                value={settings.address} 
              />
            </div>
          </div>

          {/* Footer Metadata - Fixed for Mobile Wrap */}
          <div className="bg-slate-50/80 px-6 md:px-8 py-4 md:py-5 flex flex-col sm:flex-row items-center justify-between border-t border-slate-100 gap-2">
            <div className="flex items-center gap-2 text-slate-400 font-bold text-[9px] md:text-[10px] uppercase tracking-tighter">
              <MdUpdate className="text-secondary-500" size={14} />
              Last System Sync
            </div>
            <span className="text-xs md:text-sm font-black text-slate-600">
              {settings.updated_at ? new Date(settings.updated_at).toLocaleString('en-GB') : "Pending Update"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-components
const SectionHeader = ({ title }) => (
  <h3 className="text-[10px] md:text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 md:mb-6 border-l-4 border-secondary-500 pl-3 leading-none">
    {title}
  </h3>
);

const InfoBlock = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 md:gap-4 group">
    <div className="p-2.5 md:p-3 bg-primary-100/30 rounded-lg md:rounded-xl group-hover:bg-primary-100 transition-colors duration-300 flex-shrink-0">
      {icon}
    </div>
    <div className="flex flex-col min-w-0">
      <span className="text-[0.5rem] md:text-[10px] font-bold text-slate-400 uppercase tracking-wide">{label}</span>
      <span className="text-slate-800 font-bold text-[0.8rem] md:text-lg leading-tight group-hover:text-primary-600 transition-colors break-words">
        {value || "Not Set"}
      </span>
    </div>
  </div>
);

const SocialIcon = ({ icon, href, color }) => (
  href ? (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer" 
      className={`flex items-center justify-center p-2.5 md:p-3 bg-slate-50 rounded-xl md:rounded-2xl text-slate-400 transition-all duration-300 ${color} hover:bg-white hover:shadow-md hover:scale-110`}
    >
      {icon}
    </a>
  ) : null
);

export default SettingsView;