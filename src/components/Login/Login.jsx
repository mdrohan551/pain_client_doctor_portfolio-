import { Activity, Eye, EyeOff, Heart, Lock, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../../store/services/authService";
import { useGetSettingsQuery } from "../../store/services/settingsService";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { data, isLoading } = useGetSettingsQuery();
  const settings = data || {};
  const logoSrc = settings?.data?.logo || "/images/Aristocrat-Dental";
  const siteName = settings?.data?.site_name || "load ...";
  const isDemoEnabled = import.meta.env.VITE_LOGIN_TABLE === "true";
 console.log(settings)
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    setError("");

    try {
      await dispatch(loginUser({ email, password })).unwrap();
      navigate("/admin");
    } catch (err) {
      setError(err?.toString() || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAutoFill = () => {
    setEmail("admin@deepverselab.com");
    setPassword("password123");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="min-h-screen flex bg-slate-50 ">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#F0F7FF] relative overflow-hidden items-center justify-center">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-teal-50 rounded-full blur-3xl opacity-60"></div>

        <div className="relative z-10 w-full max-w-2xl px-12">
          <div className="mb-10">
            <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold tracking-wide uppercase">
              Medical Administration
            </span>
            <h1 className="text-5xl font-extrabold text-slate-800 leading-[1.2] mt-6">
              Manage Your <span className="text-blue-600">Digital Clinic</span> with Precision.
            </h1>
            <p className="mt-4 text-slate-600 text-lg">
              Securely access your patient records, appointments, and medical portfolio settings.
            </p>
          </div>

          <div className="relative inline-block">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white w-[420px]">
              <img src={isLoading ? "./images/Aristocrat-Dental" : logoSrc} alt="Doctor Professional" className="w-full h-100 object-contain" />
            </div>

            <div className="absolute -left-10 top-15 z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-blue-50 flex items-center gap-4 transition-transform hover:scale-105">
              <div className="p-3 bg-blue-500 rounded-xl text-white">
                <Activity size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Daily Appointments</p>
                <p className="text-xl font-bold text-slate-800">24+</p>
              </div>
            </div>

            <div className="absolute -right-6 bottom-10 z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-teal-50 flex items-center gap-4 transition-transform hover:scale-105">
              <div className="p-3 bg-teal-500 rounded-xl text-white">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Data Security</p>
                <p className="text-sm font-bold text-teal-600">HIPAA Compliant</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="w-50 h-50 rounded-2xl flex items-center justify-center p-2 border border-slate-100">
              <img src={isLoading ? "/images/Aristocrat-Dental" : logoSrc} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Welcome Back</h2>
            <p className="text-slate-500 mt-2 font-medium">{siteName} Admin Portal</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-slate-700"
                  placeholder="doctor@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full pl-11 pr-12 py-3.5 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-slate-700"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm animate-shake">
                <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
                {error}
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                "Sign In to Dashboard"
              )}
            </button>

            {/* Demo Section Logic */}
            {isDemoEnabled ? (
              <>
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200"></span>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-slate-50 px-2 text-slate-500 font-medium">Quick Access</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAutoFill}
                  className="w-full py-3 bg-white text-slate-600 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2 text-sm shadow-sm"
                >
                  <span className="text-lg">🔑</span> Demo Admin Access
                </button>
              </>
            ) : (
              ""
            )}
          </div>

          <p className="mt-10 text-center text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;