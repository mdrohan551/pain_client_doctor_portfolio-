import { ArrowLeft } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useGetDoctorDetailsQuery,
  useUpdateDoctorMutation,
} from "../../../store/services/doctorsService";
import { SectionLoader } from "../../Common/Loader";

const UpdateDoctor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: currentDoctor, isLoading } = useGetDoctorDetailsQuery(id);
  const [updateDoctor, { isLoading: isUpdating, error }] =
    useUpdateDoctorMutation();

  // Initialize form data from currentDoctor when available
  const initialFormData = useMemo(() => {
    if (currentDoctor) {
      return {
        name: currentDoctor.name || "",
        specialization: currentDoctor.specialization || "",
        department: currentDoctor.department || "",
        email: currentDoctor.email || "",
        phone: currentDoctor.phone || "",
        verification: currentDoctor.verification || "",
        bio: currentDoctor.bio || "",
        experience: currentDoctor.experience || "",
        patients: currentDoctor.patients || "",
        rating: currentDoctor.rating || "5",
        status: currentDoctor.status || false,
      };
    }
    return {
      name: "",
      specialization: "",
      department: "",
      email: "",
      phone: "",
      verification: "",
      bio: "",
      experience: "",
      patients: "",
      rating: "5",
      status: true,
    };
  }, [currentDoctor]);

  const [formData, setFormData] = useState(initialFormData);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Update local state when API data arrives
  useEffect(() => {
    if (currentDoctor) {
      setFormData(initialFormData);
      setImagePreview(currentDoctor.image || null);
    }
  }, [currentDoctor, initialFormData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Faster and modern way
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = new FormData();
    submitData.append("name", formData.name);
    submitData.append("specialization", formData.specialization);
    submitData.append("department", formData.department);
    submitData.append("email", formData.email);
    submitData.append("phone", formData.phone);
    submitData.append("verification", formData.verification);
    submitData.append("bio", formData.bio);
    submitData.append("experience", formData.experience);
    submitData.append("patients", formData.patients);
    submitData.append("rating", formData.rating);
    submitData.append("status", formData.status ? "1" : "0");
    submitData.append("_method", "PUT");

    if (imageFile) {
      submitData.append("image", imageFile);
    }

    try {
      await updateDoctor({ id, formData: submitData }).unwrap();
      navigate(`/admin/doctors/${id}`);
    } catch (err) {
      console.error("Failed to update doctor:", err);
    }
  };

  if (isLoading) {
    return <SectionLoader text="Loading doctor..." />;
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white p-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Update Doctor</h1>
        <p className="text-gray-600 mt-1">Edit doctor information</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Doctor Photo
            </label>
            <div className="flex items-start gap-4">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-24 h-24 rounded-lg object-cover border-2 border-gray-200"
                />
              ) : (
                <div className="w-24 h-24 rounded-lg bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300"></div>
              )}
              <div className="flex-1">
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <label
                  htmlFor="image"
                  className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors"
                >
                  Change Image
                </label>
                <p className="text-sm text-gray-500 mt-2">
                  JPG, PNG or GIF (Max 2MB)
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Doctor Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Dr. John Doe"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="contact@doctor.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Emergency Line (Phone)
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="+880 1712-345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                verification
              </label>
              <input
                type="text"
                name="verification"
                value={formData.verification}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="verification"
              />
            </div>

            {/* Specialization */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Specialization <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., Ophthalmologist"
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., Eye Surgery"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experience (Years)
              </label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., 12+"
              />
            </div>

            {/* Patients */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Patients
              </label>
              <input
                type="number"
                name="patients"
                value={formData.patients}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., 1.5k+"
              />
            </div>

            {/* Rating Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating
              </label>
              <select
                name="rating"
                value={formData.rating}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>{num} Star{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Professional Biography
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Write a brief professional bio..."
            ></textarea>
          </div>

          {/* Status */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="status"
              name="status"
              checked={formData.status}
              onChange={handleInputChange}
              className="w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="status" className="text-sm font-medium text-gray-700">
              Active Status
            </label>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
              {error?.data?.message || error?.message || "Failed to update doctor"}
            </div>
          )}

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-0 lg:pt-4">
            <button
              type="submit"
              disabled={isUpdating}
              className="px-2 lg:px-6 py-2 text-sm lg:text-md bg-primary-500 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer font-medium"
            >
              {isUpdating ? "Updating..." : "Update Doctor"}
            </button>
            <Link
              to={`/admin/doctors/${id}`}
              className="px-2 lg:px-6 py-2 text-sm lg:text-md bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateDoctor;