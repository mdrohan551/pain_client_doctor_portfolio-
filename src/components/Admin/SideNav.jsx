import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import {
  MdOutlineDashboard,
  MdOutlineCalendarMonth,
  MdOutlineMedicalServices,
  MdOutlineMailOutline,
  MdOutlineDescription,
  MdOutlineStyle,
  MdOutlineRateReview,
  MdOutlineQuiz,
  MdOutlinePersonOutline,
  MdLogout,
  MdClose,
  MdOutlinePhotoSizeSelectActual
} from "react-icons/md";
import { FaStethoscope } from "react-icons/fa";
import { logoutUser } from "../../store/services/authService";
import { useGetSettingsQuery } from "../../store/services/settingsService";

const SideNav = ({
  isOpen = false,
  onClose = () => { },
  forceHidden = false,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { data: settingsData } = useGetSettingsQuery();
  const settings = settingsData?.data || settingsData?.settings || settingsData || {};
  const [imageError, setImageError] = useState(false);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  const navItems = [
    { name: "Dashboard", to: "/admin", icon: MdOutlineDashboard, end: true },
    { name: "Appointments", to: "/admin/appointments", icon: MdOutlineCalendarMonth },
    { name: "Doctors", to: "/admin/doctors", icon: FaStethoscope },
    { name: "Services", to: "/admin/services", icon: MdOutlineMedicalServices },
    { name: "Contacts", to: "/admin/contacts", icon: MdOutlineMailOutline },
    { name: "Blogs", to: "/admin/blogs", icon: MdOutlineDescription },
    { name: "Pages", to: "/admin/pages", icon: MdOutlineStyle },
    { name: "Banner", to: "/admin/banner", icon: MdOutlinePhotoSizeSelectActual },
    { name: "Testimonials", to: "/admin/testimonials", icon: MdOutlineRateReview },
    { name: "FAQs", to: "/admin/faqs", icon: MdOutlineQuiz },
    { name: "Profile", to: "/admin/profile", icon: MdOutlinePersonOutline },
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-white text-slate-900 flex flex-col border-r border-slate-100 transform transition-transform duration-300 ease-in-out z-40 ${isOpen ? "translate-x-0" : "-translate-x-full"
          } ${forceHidden ? "lg:-translate-x-full" : "lg:translate-x-0"} lg:static lg:flex lg:flex-shrink-0 shadow-xl lg:shadow-none`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <div className="flex-1 flex justify-center">
            {settings.logo && !imageError ? (
              <img
                src={settings.logo || ""}
                alt={settings?.site_name || "logo"}
                className="h-12 w-auto object-contain"
                onError={() => setImageError(true)}
              />
            ) : (

              <img
                src={"/images/Aristocrat-Dental.png"}
                alt={"loading..."}
                className="h-12 w-auto object-contain"

              />
            )}
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
            aria-label="Close sidebar"
          >
            <MdClose size={24} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-6 px-4 overflow-y-auto space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-200 group ${isActive
                    ? "bg-primary-50 text-primary-700 shadow-sm shadow-primary-100/50"
                    : "text-slate-500 hover:bg-slate-50 hover:text-primary-600"
                  }`
                }
              >
                <Icon size={22} className="flex-shrink-0" />
                <span className="text-sm tracking-wide">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-slate-50">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-3 w-full px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all duration-200 font-bold text-sm cursor-pointer border border-red-100/50"
          >
            <MdLogout size={20} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default SideNav;