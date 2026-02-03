import {
  ArrowLeft,
  Calendar,
  Clock,
  Mail,
  Phone,
  Stethoscope,
  Trash,
  User,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useDeleteAppointmentMutation,
  useGetAppointmentDetailsQuery,
  useUpdateAppointmentStatusMutation,
} from "../../../store/services/appointmentsService";
import { SectionLoader } from "../../Common/Loader";
const AppointmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  // Queries & Mutations
  const {
    data: appointment,
    isLoading,
    error,
  } = useGetAppointmentDetailsQuery(id);
  const [deleteAppointment, { isLoading: isDeleting }] = useDeleteAppointmentMutation();
  const [updateStatus, { isLoading: isUpdating }] = useUpdateAppointmentStatusMutation();
  const [currentStatus, setCurrentStatus] = useState("");
  useEffect(() => {
    if (appointment) {
      setCurrentStatus(appointment.status || "pending");
    }
  }, [appointment]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      try {
        await deleteAppointment(id).unwrap();
        navigate("/admin/appointments");
      } catch (err) {
        console.error("Failed to delete appointment:", err);
      }
    }
  };
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    try {
      await updateStatus({ id, status: newStatus }).unwrap();
      setCurrentStatus(newStatus);
    } catch (err) {
      console.error("Failed to update status:", err);
      setCurrentStatus(appointment.status);
    }
  };
  if (isLoading) {
    return <SectionLoader text="Loading appointment..." />;
  }
  if (error || !appointment) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Calendar className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-3xl font-black text-gray-800 mb-4">
          Appointment Not Found
        </h2>
        <Link
          to="/admin/appointments"
          className="text-primary-600 font-bold hover:underline flex items-center gap-2">
          <ArrowLeft size={18} /> Back to Appointments
        </Link>
      </div>
    );
  }
  const appointmentDate = new Date(appointment.appointment_date);
  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      {/* Navigation & Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter leading-none">
              {appointment.patient_name}
            </h1>
            <div className="flex items-center gap-3 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-bold">
                {appointmentDate.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
          {/* Status Select & Delete Button */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
            <div className="relative">
              <select
                value={currentStatus}
                onChange={handleStatusChange}
                disabled={isUpdating}
                className={`appearance-none pl-5 pr-10 py-2.5 rounded-xl font-black uppercase tracking-widest text-[10px] border cursor-pointer outline-none transition-all disabled:opacity-50 ${
                  currentStatus === "confirmed"
                    ? "bg-emerald-50 border-emerald-100 text-emerald-700"
                    : currentStatus === "cancelled"
                    ? "bg-rose-50 border-rose-100 text-rose-700"
                    : "bg-amber-50 border-amber-100 text-amber-700"
                }`}
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-current">
                {isUpdating ? (
                  <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <ChevronDown size={14} />
                )}
              </div>
            </div>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex items-center gap-2 px-4 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Trash size={16} />
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        {/* Quick Details Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              icon: User,
              label: "Patient Name",
              val: appointment.patient_name,
              color: "text-blue-500",
            },
            {
              icon: Phone,
              label: "Phone Number",
              val: appointment.phone,
              color: "text-primary-600",
            },
            {
              icon: Clock,
              label: "Time",
              val: appointmentDate.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
                timeZone: "UTC",
              }),
              color: "text-amber-500",
            },
            {
              icon: Calendar,
              label: "Date",
              val: appointmentDate.toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              }),
              color: "text-rose-500",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-50 group hover:border-primary-600/30 transition-all"
            >
              <div
                className={`w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center ${item.color} group-hover:bg-primary-600 group-hover:text-white transition-all`}
              >
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-0.5">
                  {item.label}
                </p>
                <p className="text-gray-900 font-bold text-sm tracking-tight">
                  {item.val}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* Doctor & Service Info */}
        <div className="space-y-4">
          <h3 className="text-gray-900 font-black text-xs uppercase tracking-[0.3em] flex items-center gap-3">
            Appointment Details <div className="h-[1px] flex-1 bg-gray-100" />
          </h3>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-1">
                  Doctor
                </p>
                <p className="text-gray-900 font-bold text-base">
                  {appointment.doctor ? (
                    <>
                      {appointment.doctor.name}
                      <span className="text-gray-500 text-sm ml-2 font-normal">
                        ({appointment.doctor.specialization})
                      </span>
                    </>
                  ) : (
                    "Not assigned"
                  )}
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-1">
                Service
              </p>
              <p className="text-gray-900 font-bold text-base">
                {appointment.service?.title || "N/A"}
              </p>
            </div>
          </div>
        </div>
        {appointment.message && (
          <div className="space-y-4">
            <h3 className="text-gray-900 font-black text-xs uppercase tracking-[0.3em] flex items-center gap-3">
              <Mail className="w-4 h-4" /> Patient Message{" "}
              <div className="h-[1px] flex-1 bg-gray-100" />
            </h3>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 ">
              <p className="text-gray-700 leading-relaxed">
                {appointment.message}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentDetails;