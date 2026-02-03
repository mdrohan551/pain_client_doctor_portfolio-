import { ChevronDown, CircleUser, LogOut, Menu, HelpCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Joyride, { STATUS } from "react-joyride";
import { logoutUser } from "../../store/services/authService";
import SideNav from "./SideNav";
import { TOUR_STEPS, TOUR_STYLES } from "../Toure/TOUR_STEPS";


const AdminLayout = () => {
  const [sideOpen, setSideOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [runTour, setRunTour] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const hasSeenTour = localStorage.getItem("admin_tour_completed");
    if (!hasSeenTour) {
      setRunTour(true);
    }
  }, []);

  const handleJoyrideCallback = (data) => {
    const { status } = data;
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      localStorage.setItem("admin_tour_completed", "true");
      setRunTour(false);
    }
  };

  const handleRestartTour = () => {
    setRunTour(false);
    setTimeout(() => setRunTour(true), 100);
  };

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Joyride
        steps={TOUR_STEPS}
        run={runTour}
        continuous
        showSkipButton
        showProgress
        callback={handleJoyrideCallback}
        styles={TOUR_STYLES}
      />

      <SideNav isOpen={sideOpen} onClose={() => setSideOpen(false)} />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="flex-shrink-0 z-20 flex items-center justify-between px-4 md:px-6 lg:px-8 py-2 border-b border-gray-100 bg-white ">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSideOpen(true)}
              className="lg:hidden p-2 rounded-md hover:bg-primary-50 transition-colors">
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="profile-tour-target flex items-center gap-2 md:gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors group">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-sm font-semibold text-white">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-800">
                  {user?.name || "Admin User"}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.email || "admin@deepverselab.com"}
                </p>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform ${profileDropdownOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {profileDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setProfileDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20 animate-in fade-in zoom-in-95">
                  <Link
                    to="/admin/profile"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-gray-700">
                    <CircleUser className="w-4 h-4" />
                    <span className="text-sm font-medium">Profile</span>
                  </Link>
                  <button
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-red-600">
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto bg-white">
          <Outlet />
        </main>

        <footer className="flex-shrink-0 border-t border-gray-100 bg-white px-4 md:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-gray-600">
            <p>© {new Date().getFullYear()} Deep Verse. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <button
                onClick={handleRestartTour}
                className="flex cursor-pointer items-center gap-1 text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Help Tour</span>
              </button>

              <span className="text-gray-300">|</span>

              <Link
                to="/admin/settings"
                className="settings-tour-target hover:text-primary-600 transition-colors">
                Settings
              </Link>
              <span className="text-gray-300">|</span>
              <Link to="/admin/guide" className="hover:text-primary-600 transition-colors">
                How to Use
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;