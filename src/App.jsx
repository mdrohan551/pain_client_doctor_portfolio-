import { useSelector } from "react-redux";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import AdminLayout from "./components/Admin/AdminLayout";
import Dashboard from "./components/Admin/Dashboard";
import NotFound from "./components/Common/NotFound";
import ProtectedRoute from "./components/Common/ProtectedRoute";
import LandingPage from "./components/LandingPage/LandingPage";
import Login from "./components/Login/Login";
import AppointmentDetails from "./components/pages/Appointments/AppointmentDetails";
import GetAllAppointments from "./components/pages/Appointments/GetAllAppointments";
import AddBlog from "./components/pages/Blogs/AddBlog";
import BlogDetails from "./components/pages/Blogs/BlogDetails";
import GetAllBlogs from "./components/pages/Blogs/GetAllBlogs";
import UpdateBlog from "./components/pages/Blogs/UpdateBlog";
import ContactDetails from "./components/pages/Contacts/ContactDetails";
import ContactPage from "./components/pages/Contacts/ContactPage";
import GetAllContacts from "./components/pages/Contacts/GetAllContacts";
import AddDoctor from "./components/pages/Doctors/AddDoctor";
import DoctorDetails from "./components/pages/Doctors/DoctorDetails";
import GetAllDoctors from "./components/pages/Doctors/GetAllDoctors";
import UpdateDoctor from "./components/pages/Doctors/UpdateDoctor";
import AddPage from "./components/pages/Pages/AddPage";
import GetAllPages from "./components/pages/Pages/GetAllPages";
import PageDetails from "./components/pages/Pages/PageDetails";
import UpdatePage from "./components/pages/Pages/UpdatePage";
import AddService from "./components/pages/Services/AddService";
import GetAllServices from "./components/pages/Services/GetAllServices";
import ServiceDetails from "./components/pages/Services/ServiceDetails";
import UpdateService from "./components/pages/Services/UpdateService";
import Profile from "./components/pages/Profile/Profile";
import SettingsView from "./components/pages/Settings/SettingsView";
import AllBlogsPage from "./components/pages/PublicPages/AllBlogsPage";
import AllDoctorsPage from "./components/pages/PublicPages/AllDoctorsPage";
import AllServicesPage from "./components/pages/PublicPages/AllServicesPage";
import BlogDetailsPage from "./components/pages/PublicPages/BlogDetailsPage";
import DoctorDetailsPage from "./components/pages/PublicPages/DoctorDetailsPage";
import PageDetailsPage from "./components/pages/PublicPages/PageDetailsPage";
import ServiceDetailsPage from "./components/pages/PublicPages/ServiceDetailsPage";
import UpdateSettings from "./components/pages/Profile/UpdateSettings";
import UserLayout from "./components/LandingPage/UserLayout";
import AddBanner from "./components/pages/banners/AddBanner";
import BannerList from "./components/pages/banners/BannerList";
import UpdateBanner from "./components/pages/banners/UpdateBanner";
import BannerDetails from "./components/pages/banners/BannerDetails";
import GetAllTestimonials from "./components/pages/Testimonials/GetAllTestimonials";
import AddTestimonial from "./components/pages/Testimonials/AddTestimonial";
import TestimonialDetails from "./components/pages/Testimonials/TestimonialDetails";
import UpdateTestimonial from "./components/pages/Testimonials/UpdateTestimonial";
import GetAllFAQs from "./components/pages/FAQs/GetAllFAQs";
import AddFAQ from "./components/pages/FAQs/AddFAQ";
import FAQDetails from "./components/pages/FAQs/FAQDetails";
import UpdateFAQ from "./components/pages/FAQs/UpdateFAQ";
import ScrollToTop from "./components/Common/ScrollToTop";
import AppointmentForm from "./components/Appointment/AppointmentForm";
import Guide from "./components/pages/Guide";

// ... existing imports

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public Routes Wrapped in UserLayout */}
        <Route element={<UserLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services" element={<AllServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetailsPage />} />
          <Route path="/doctors" element={<AllDoctorsPage />} />
          <Route path="/doctors/:id" element={<DoctorDetailsPage />} />
          <Route path="/blogs" element={<AllBlogsPage />} />
          <Route path="/appointment" element={<AppointmentForm />} />
          <Route path="/blogs/:id" element={<BlogDetailsPage />} />
          <Route path="/pages/:key" element={<PageDetailsPage />} />
        </Route>

        {/* Root Redirect Logic */}
        <Route
          path="/dashboard-redirect"
          element={
            isAuthenticated ? (
              <Navigate to="/admin" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Login Route */}
        <Route path="/login" element={<Login />} />

        {/* Admin Guide Route (Protected but WITHOUT AdminLayout) */}
        <Route
          path="/admin/guide"
          element={
            <ProtectedRoute>
              <Guide />
            </ProtectedRoute>
          }
        />

        {/* Protected Admin Routes (WITH AdminLayout) */}
        <Route path="/admin/*" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route
            path="patients"
            element={
              <div style={{ padding: "2rem" }}>
                <h2>Patients Module</h2>
                <p>Coming soon...</p>
              </div>
            }
          />
          <Route path="appointments" element={<GetAllAppointments />} />
          <Route path="appointments/:id" element={<AppointmentDetails />} />
          <Route path="doctors" element={<GetAllDoctors />} />
          <Route path="doctors/add" element={<AddDoctor />} />
          <Route path="doctors/:id" element={<DoctorDetails />} />
          <Route path="doctors/update/:id" element={<UpdateDoctor />} />
          <Route path="services" element={<GetAllServices />} />
          <Route path="services/add" element={<AddService />} />
          <Route path="services/:id" element={<ServiceDetails />} />
          <Route path="services/update/:id" element={<UpdateService />} />
          <Route path="contacts" element={<GetAllContacts />} />
          <Route path="contacts/:id" element={<ContactDetails />} />
          <Route path="blogs" element={<GetAllBlogs />} />
          <Route path="blogs/add" element={<AddBlog />} />
          <Route path="blogs/:id" element={<BlogDetails />} />
          <Route path="blogs/update/:id" element={<UpdateBlog />} />
          <Route path="pages" element={<GetAllPages />} />
          <Route path="pages/add" element={<AddPage />} />
          <Route path="pages/:key" element={<PageDetails />} />
          <Route path="pages/update/:key" element={<UpdatePage />} />
          <Route path="settings" element={<SettingsView />} />
          <Route path="settings/update" element={<UpdateSettings />} />
          <Route path="profile" element={<Profile />} />
          <Route path="banner" element={<BannerList />} />
          <Route path="banner/add" element={<AddBanner />} />
          <Route path="banner/update/:id" element={<UpdateBanner />} />
          <Route path="banner/:id" element={<BannerDetails />} />
          <Route path="testimonials" element={<GetAllTestimonials />} />
          <Route path="testimonials/add" element={<AddTestimonial />} />
          <Route path="testimonials/:id" element={<TestimonialDetails />} />
          <Route path="testimonials/update/:id" element={<UpdateTestimonial />} />
          <Route path="faqs" element={<GetAllFAQs />} />
          <Route path="faqs/add" element={<AddFAQ />} />
          <Route path="faqs/:id" element={<FAQDetails />} />
          <Route path="faqs/update/:id" element={<UpdateFAQ />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;

