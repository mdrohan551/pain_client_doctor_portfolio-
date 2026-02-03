import { Select } from "antd";
import { Clock, X, User, Phone, Calendar, MessageSquare, Stethoscope, Briefcase, CheckCircle2, AlertTriangle, PhoneCall, PartyPopper } from "lucide-react";
import { useEffect, useState } from "react";
import confetti from 'canvas-confetti';
import { useCreateAppointmentMutation, useGetAppointmentDetailsQuery } from "../../store/services/appointmentsService";
import { useGetAllDoctorsQuery } from "../../store/services/doctorsService";
import { useGetAllServicesQuery } from "../../store/services/servicesService";
import { useGetSettingsQuery } from "../../store/services/settingsService";

const AppointmentForm = ({ isOpen, onClose, preSelectedDoctorId }) => {
  const [id, setId] = useState();
  const isModal = isOpen !== undefined;

  const [formData, setFormData] = useState({
    patient_name: "",
    phone: "",
    appointment_date: "",
    message: "",
    doctor_id: "",
    service_id: "",
  });
  const { data: settingsData } = useGetSettingsQuery();
  const settings = settingsData?.data || settingsData || {};
  const { data: doctorsData } = useGetAllDoctorsQuery({ query: "all" });
  const { data: servicesData } = useGetAllServicesQuery({ query: "all" });
  const [createAppointment, { isLoading, error, isSuccess }] = useCreateAppointmentMutation();

  const { data: appointment } = useGetAppointmentDetailsQuery(id, {
    skip: !id,
  });

  useEffect(() => {
    if (appointment?.status === "confirmed") {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10B981', '#34D399', '#ffffff']
      });

      localStorage.removeItem("appointment");
    }
  }, [appointment?.status]);

  const doctors = doctorsData?.getAllDoctors || [];
  const services = servicesData?.getAllServices || [];

  useEffect(() => {
    const savedData = localStorage.getItem("appointment");
    if (savedData) {
      try {
        const appointmentObj = JSON.parse(savedData);
        if (appointmentObj?.id) {
          setId(appointmentObj.id);
        }
      } catch (err) {
        console.error("Error parsing localStorage data:", err);
      }
    }
    if (preSelectedDoctorId) {
      setFormData((prev) => ({ ...prev, doctor_id: preSelectedDoctorId }));
    }
  }, [preSelectedDoctorId]);

  useEffect(() => {
    if (isModal && isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    }
  }, [isOpen, isModal]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isModal && isOpen) {
        onClose?.();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose, isModal]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    let rawDate = formData.appointment_date; 
    let formattedDate = "";

    if (rawDate) {
      formattedDate = rawDate.replace('T', ' ');
      if (formattedDate.length === 16) {
        formattedDate += ":00";
      }
    }

    let res = await createAppointment({
      ...formData,
      appointment_date: formattedDate, 
      doctor_id: parseInt(formData.doctor_id),
      service_id: parseInt(formData.service_id),
    }).unwrap();

    if (res.success === true) {
      localStorage.setItem("appointment", JSON.stringify(res.data));
      setId(res.data.id);
    }
    setFormData({
      patient_name: "",
      phone: "",
      appointment_date: "",
      message: "",
      doctor_id: "",
      service_id: "",
    });

    if (isModal) {
      setTimeout(() => {
        onClose?.();
      }, 2000);
    }
  } catch (err) {
    console.error("Failed to create appointment:", err);
  }
};
  if (isModal && !isOpen) return null;

  const FormContent = (
    <div
      className={`${isModal
        ? "bg-white rounded-[2rem] shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
        : "bg-white rounded-[2rem] shadow-lg max-w-4xl mx-auto overflow-hidden flex flex-col my-10 border border-gray-100 mt-30"
        }`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="relative bg-gradient-to-br from-primary-600 to-primary-400 p-8 text-white">
        {isModal && (
          <button
            onClick={onClose}
            className="absolute right-6 top-6 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all hover:rotate-90"
          >
            <X size={20} />
          </button>
        )}
        <div className="flex items-center gap-4 mb-2">
          <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
            <Calendar size={28} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Book a Visit</h2>
            <p className="text-white/80 font-medium">Schedule your appointment in minutes</p>
          </div>
        </div>
      </div>

      <div className={`p-8 ${isModal ? "overflow-y-auto flex-1" : ""} bg-gray-50/50`}>

        {appointment?.status === "pending" && (
          <div className="bg-amber-50 border-l-4 border-amber-500 text-amber-800 p-6 rounded-r-xl flex flex-col items-center text-center gap-3 animate-pulse mb-6">
            <Clock className="text-amber-500" size={48} />
            <h3 className="text-xl font-bold">Appointment Pending</h3>
            <p>Your request is currently under review. Please wait for our confirmation message.</p>
          </div>
        )}

        {appointment?.status === "cancelled" && (
          <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-800 p-8 rounded-r-xl flex flex-col items-center text-center gap-4 mb-6 animate-in fade-in zoom-in">
            <div className="bg-rose-100 p-4 rounded-full">
              <AlertTriangle className="text-rose-600" size={48} />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Appointment Cancelled</h3>
              <p className="text-rose-700/80 mb-4">We are sorry, but your appointment has been cancelled. Please contact our support team for further assistance.</p>
              <div className="flex items-center justify-center gap-3 bg-white py-3 px-6 rounded-2xl shadow-sm border border-rose-100">

                <a href={`tel:${settings.phone || "#"} `} target="_blank" className="flex items-center justify-center gap-2">
                  <PhoneCall className="text-rose-500" size={20} />
                  <span className="font-semibold text-rose-600 hover:underline ml-2">{settings.phone || "N/A"}</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {appointment?.status === "confirmed" && (
          <div className="bg-emerald-50 border-l-4 border-emerald-500 text-emerald-800 p-6 rounded-r-xl flex flex-col items-center text-center gap-3 animate-in fade-in zoom-in mb-6">
            <PartyPopper className="text-emerald-500 animate-bounce" size={48} />
            <h3 className="text-xl font-bold">Welcome Back!</h3>
            <p>Your previous appointment was successful. You can now book a new session if needed.</p>
          </div>
        )}

        {(appointment?.status !== "pending" && appointment?.status !== "cancelled") && (
          <form onSubmit={handleSubmit} className="space-y-6">
            {isSuccess && (
              <div className="bg-emerald-50 border-l-4 border-emerald-500 text-emerald-800 p-4 rounded-r-xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
                <CheckCircle2 className="text-emerald-500" size={24} />
                <span className="font-semibold">Appointment booked successfully! We'll contact you soon.</span>
              </div>
            )}

            {error && (
              <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-800 p-4 rounded-r-xl flex flex-col gap-2 animate-in slide-in-from-top-4 duration-300">
                <div className="flex items-center gap-3">
                  <X className="text-rose-500 border-2 border-rose-500 rounded-full" size={18} />
                  <span className="font-semibold">{error?.data?.message || "Something went wrong. Try again."}</span>
                </div>
                {error?.data?.errors?.appointment_date && (
                  <p className="text-sm text-rose-600 font-medium ml-8">
                    {error.data.errors.appointment_date[0]}
                  </p>
                )}
              </div>
            )}

            <fieldset className="space-y-6 border-none p-0 m-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-1">
                    <User size={16} className="text-primary-500" /> Patient Name
                  </label>
                  <input
                    type="text"
                    name="patient_name"
                    value={formData.patient_name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all shadow-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-1">
                    <Phone size={16} className="text-primary-500" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all shadow-sm"
                    placeholder="017XXXXXXXX"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-1">
                  <Clock size={16} className="text-primary-500" /> Preferred Date & Time
                </label>
                <input
                  type="datetime-local"
                  name="appointment_date"
                  value={formData.appointment_date}
                  onChange={handleInputChange}
                  required
                  className={`w-full px-5 py-3 bg-white border ${error?.data?.errors?.appointment_date ? 'border-rose-500' : 'border-gray-200'} rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all shadow-sm`}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-1">
                    <Stethoscope size={16} className="text-primary-500" /> Specialist
                  </label>
                  <Select
                    id="doctor_id"
                    value={formData.doctor_id || undefined}
                    onChange={(value) => handleInputChange({ target: { name: "doctor_id", value } })}
                    placeholder="Select a Doctor"
                    className="w-full h-[50px] custom-antd-select"
                    size="large"
                    options={doctors.map((doctor) => ({
                      value: doctor.id,
                      label: `${doctor.name} (${doctor.specialization})`,
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-1">
                    <Briefcase size={16} className="text-primary-500" /> Healthcare Service
                  </label>
                  <Select
                    id="service_id"
                    value={formData.service_id || undefined}
                    onChange={(value) => handleInputChange({ target: { name: "service_id", value } })}
                    placeholder="Select a Service"
                    className="w-full h-[50px] custom-antd-select"
                    size="large"
                    options={services.map((service) => ({
                      value: service.id,
                      label: service.title,
                    }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-1">
                  <MessageSquare size={16} className="text-primary-500" /> Additional Notes
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-5 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all shadow-sm resize-none"
                  placeholder="Tell us about your concern..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 mt-4 transition-all bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:shadow-xl hover:shadow-primary-500/20 active:scale-[0.98] cursor-pointer"
              >
                {isLoading ? (
                  <><Clock size={20} className="animate-spin" /> Processing...</>
                ) : isSuccess ? (
                  <><CheckCircle2 size={20} /> Confirmed</>
                ) : (
                  "Confirm Appointment"
                )}
              </button>
            </fieldset>
          </form>
        )}
      </div>

      <style jsx global>{`
        .custom-antd-select .ant-select-selector {
          border-radius: 1rem !important;
          border-color: #e5e7eb !important;
          height: 50px !important;
          display: flex !important;
          align-items: center !important;
          padding: 0 1.25rem !important;
          box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05) !important;
        }
      `}</style>
    </div>
  );

  if (isModal) {
    return (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-300"
        onClick={onClose}
      >
        {FormContent}
      </div>
    );
  }

  return <div className="container mx-auto px-4">{FormContent}</div>;
};

export default AppointmentForm;