import { 
  CalendarDays, 
  FileText, 
  Mail, 
  Stethoscope, 
  Users, 
  ArrowUpRight, 
  Clock, 
  CheckCircle2, 
  XCircle 
} from "lucide-react";
import { useGetDashboardStatsQuery } from "../../store/services/dashboardService";
import { SectionLoader } from "../Common/Loader";
import { Link } from "react-router-dom";
import { useGetSettingsQuery } from "../../store/services/settingsService";

const Dashboard = () => {
  const { data, isLoading, error } = useGetDashboardStatsQuery();
   const { data:setting } = useGetSettingsQuery();
   const settings = setting?.settings || setting || {};

  const stats = data?.data || {};
  const recentAppointments = stats.recent_appointments || [];


  if (isLoading) return <SectionLoader text="Loading dashboard..." />;

  if (error) {
    return (
      <div className="p-8 bg-red-50 border border-red-100 rounded-2xl text-red-600">
        <h2 className="text-xl font-bold">Data Fetch Error</h2>
        <p>Something went wrong while loading the dashboard stats.</p>
      </div>
    );
  }

  const statConfig = [
    { label: "Total Doctors", value: stats.total_doctors, icon: Stethoscope, color: "from-blue-500 to-blue-600" },
    { label: "Total Services", value: stats.total_services, icon: FileText, color: "from-purple-500 to-purple-600" },
    { label: "Total Blogs", value: stats.total_blogs, icon: Users, color: "from-pink-500 to-pink-600" },
    { label: "Appointments", value: stats.total_appointments, icon: CalendarDays, color: "from-orange-500 to-orange-600" },
    { label: "Total Inquiries", value: stats.total_contacts, icon: Mail, color: "from-emerald-500 to-emerald-600" },
  ];

  return (
    <div className="max-w-full min-h-screen space-y-8 pb-10">
      {/* Welcome Header */}
      <div className="relative overflow-hidden bg-slate-900 rounded-3xl p-8 md:p-12 text-white">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
            {settings?.data.site_name || "loading..."}
          </h1>
          <p className="text-slate-400 text-lg max-w-md font-medium">
            Monitor clinic performance, manage doctors, and track patient appointments in real-time.
          </p>
        </div>
        {/* Decorative Background Elements */}
        <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[10%] w-48 h-48 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {statConfig.map((item, idx) => (
          <div key={idx} className="group bg-white p-5 rounded-2xl border border-slate-100 hover:border-blue-100 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{item.label}</p>
              <h3 className="text-3xl font-black text-slate-800 mt-1">{item.value || 0}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Appointments Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-xl font-bold text-slate-800">Recent Appointments</h3>
            <Link to={`/admin/appointments`} className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Patient</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentAppointments.slice(0, 5).map((app, i) => (
                  
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-800">{app.patient_name}</div>
                      <div className="text-xs text-slate-500">{app.service_name}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{new Date(app.appointment_date).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                        app.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Appointment Status Chart Replacement (Visual Summary) */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Booking Overview</h3>
          <div className="space-y-6">
            <StatusProgressBar label="Confirmed" count={stats.total_confirmed} total={stats.total_appointments} icon={CheckCircle2} color="bg-emerald-500" />
            <StatusProgressBar label="Pending" count={stats.total_pending} total={stats.total_appointments} icon={Clock} color="bg-amber-500" />
            <StatusProgressBar label="Cancelled" count={stats.total_cancelled} total={stats.total_appointments} icon={XCircle} color="bg-rose-500" />
          </div>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <p className="text-sm text-blue-800 font-medium leading-relaxed">
              💡 <strong>Insight:</strong> You have {stats.total_pending} appointments waiting for confirmation today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusProgressBar = ({ label, count, total, icon: Icon, color }) => {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-slate-400" />
          <span className="text-sm font-bold text-slate-600">{label}</span>
        </div>
        <span className="text-sm font-black text-slate-800">{count}</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full ${color} transition-all duration-1000`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
};

export default Dashboard;