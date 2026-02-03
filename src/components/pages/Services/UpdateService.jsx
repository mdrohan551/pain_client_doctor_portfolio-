import { ArrowLeft } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useGetServiceDetailsQuery,
  useUpdateServiceMutation,
} from "../../../store/services/servicesService";
import { SectionLoader } from "../../Common/Loader";

const UpdateService = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: serviceData, isLoading: loadingDetails } = useGetServiceDetailsQuery(id);
  const [updateService, { isLoading, error }] = useUpdateServiceMutation();

  // Initialize form data
  const initialFormData = useMemo(() => {
    if (serviceData) {
      return {
        title: serviceData.title || "",
        slug: serviceData.slug || "",
        short_description: serviceData.short_description || "", 
        description: serviceData.description || "",
        status: serviceData.status === 1 || serviceData.status === true,
      };
    }
    return {
      title: "",
      slug: "",
      short_description: "",
      description: "",
      status: true,
    };
  }, [serviceData]);

  const [formData, setFormData] = useState(initialFormData);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // validation errors extraction
  const validationErrors = error?.data?.errors || {};

  // Sync state when data is loaded
  useEffect(() => {
    if (serviceData) {
      setFormData(initialFormData);
      setImagePreview(serviceData.image || null);
    }
  }, [serviceData, initialFormData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "title") {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setFormData((prev) => ({ ...prev, slug }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = new FormData();
    submitData.append("title", formData.title);
    submitData.append("slug", formData.slug);
    submitData.append("short_description", formData.short_description); // নতুন ফিল্ড অ্যাপেন্ড
    submitData.append("description", formData.description);
    submitData.append("status", formData.status ? "1" : "0");
    submitData.append("_method", "PUT"); // Laravel Multipart Update এর জন্য জরুরি

    if (imageFile) {
      submitData.append("image", imageFile);
    }

    try {
      await updateService({ id, formData: submitData }).unwrap();
      navigate("/admin/services");
    } catch (err) {
      console.error("Failed to update service:", err);
    }
  };

  if (loadingDetails) {
    return <SectionLoader text="Loading service details..." />;
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      <div className="mb-6 flex items-center gap-4">
        <Link to="/admin/services" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Update Service</h1>
          <p className="text-gray-600 mt-1">Edit service details below</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Service Image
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
                  className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Change Image
                </label>
                <p className="text-xs text-gray-500 mt-2">PNG, JPG, WEBP up to 5MB</p>
                {validationErrors.image && <p className="text-red-500 text-xs mt-1">{validationErrors.image[0]}</p>}
              </div>
            </div>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 ${validationErrors.title ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Enter service title"
            />
            {validationErrors.title && <p className="text-red-500 text-xs mt-1">{validationErrors.title[0]}</p>}
          </div>

          {/* Slug */}
          <div>
            <label htmlFor="slug" className="hidden text-sm font-medium text-gray-700 mb-2">
              Slug <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="slug"
              name="slug"
              value={formData.slug}
              onChange={handleInputChange}
              required
              className={`w-full px-4 py-2 hidden border rounded-lg focus:ring-2 focus:ring-primary-500 ${validationErrors.slug ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="service-url-slug"
            />
            {validationErrors.slug && <p className="text-red-500 text-xs mt-1">{validationErrors.slug[0]}</p>}
          </div>

          {/* Short Description (New Field) */}
          <div>
            <label htmlFor="short_description" className="block text-sm font-medium text-gray-700 mb-2">
              Short Description
            </label>
            <textarea
              id="short_description"
              name="short_description"
              value={formData.short_description}
              onChange={handleInputChange}
              rows={2}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 ${validationErrors.short_description ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="A brief summary of the service"
            ></textarea>
            {validationErrors.short_description && <p className="text-red-500 text-xs mt-1">{validationErrors.short_description[0]}</p>}
          </div>

          {/* Detailed Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={5}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 ${validationErrors.description ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Enter detailed service description"
            ></textarea>
            {validationErrors.description && <p className="text-red-500 text-xs mt-1">{validationErrors.description[0]}</p>}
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

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="px-2 lg:px-6 py-2 bg-primary-500 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer font-medium"
            >
              {isLoading ? "Updating..." : "Update Service"}
            </button>
            <Link
              to="/admin/services"
              className="px-2 lg:px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateService;