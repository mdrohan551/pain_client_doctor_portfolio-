import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useGetSettingsQuery } from "../../store/services/settingsService";
import AppointmentForm from "../Appointment/AppointmentForm";
import Hero from "./Hero";
import Services from "./Services";
import WhoWeAre from "./WhoWeAre";
import Treatment from "./Treatment";
import OurTeam from "./OurTeam";
import ContactSection from "./ContactSection";
import { useSeo } from "../SEO/useSeo";
import TestimonialSection from "./TestimonialSection";
import FAQSection from "./FAQSection";

const LandingPage = () => {
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const location = useLocation();
  const { data: settingsData } = useGetSettingsQuery();
  const settings = settingsData?.data || settingsData || {};
  useSeo(
    settings?.site_name ,
    settings?.meta_description || "Aristocrat Dental | Best Doctor Portfolio & Healthcare Solutions.",
    settings?.meta_keywords || "healthcare, medical services, doctors, clinics",
    settings?.logo || "/images/og-image.jpg"
  );
  useEffect(() => {
    if (location?.hash) {
      const id = location.hash.replace("#", "");
      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          setTimeout(() => {
            const e2 = document.getElementById(id);
            if (e2) e2.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 120);
        }
      };
      requestAnimationFrame(scrollToHash);
    }
  }, [location]);

  return (
    <>
      <Hero onOpenModal={() => setAppointmentModalOpen(true)} />
      <WhoWeAre settings={settings} />
      <Services />
      <TestimonialSection />
      <Treatment />
      <OurTeam
        setAppointmentModalOpen={setAppointmentModalOpen}
        setSelectedDoctorId={setSelectedDoctorId}
      />
      <FAQSection />
      <ContactSection />
      <AppointmentForm
        isOpen={appointmentModalOpen}
        onClose={() => setAppointmentModalOpen(false)}
        preSelectedDoctorId={selectedDoctorId}
      />
    </>
  );
};

export default LandingPage;