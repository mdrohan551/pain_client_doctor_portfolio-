import { ArrowLeft } from "lucide-react";
import { useMemo, useState, useEffect } from "react"; 
import { useNavigate } from "react-router-dom";
import {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} from "../../../store/services/settingsService";
import { SectionLoader } from "../../Common/Loader";

const UpdateSettings = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetSettingsQuery();
  const [updateSettings, { isLoading: isUpdating, error }] =
    useUpdateSettingsMutation();
  const settings = data?.data || data?.settings || {};

  const initialFormData = useMemo(
    () => ({
      site_name: settings.site_name || "",
      phone: settings.phone || "",
      email: settings.email || "",
      address: settings.address || "",
      facebook_link: settings.facebook_link || "",
      instagram_link: settings.instagram_link || "",
      linkedin_link: settings.linkedin_link || "",
    }),
    [settings]
  );

  const [formData, setFormData] = useState(initialFormData);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  useEffect(() => {
    if (settings && Object.keys(settings).length > 0) {
      setFormData(initialFormData);
      setLogoPreview(settings.logo || null); 
    }
  }, [settings, initialFormData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file); 
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result); 
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const submitData = new FormData();
    submitData.append("site_name", formData.site_name);
    submitData.append("phone", formData.phone);
    submitData.append("email", formData.email);
    submitData.append("address", formData.address);
    submitData.append("facebook_link", formData.facebook_link);
    submitData.append("instagram_link", formData.instagram_link);
    submitData.append("linkedin_link", formData.linkedin_link);
 
    if (logoFile) {
      submitData.append("logo", logoFile);
    }

    let apiPayload;
    if (settings && settings.id) {
      submitData.append("_method", "PUT");
      apiPayload = { id: settings.id, formData: submitData };
    } else {
      apiPayload = { id: "", formData: submitData };
    }
    
    try {
      await updateSettings(apiPayload).unwrap();
      navigate("/admin/profile");
    } catch {
      console.error("Failed to update settings");
    }
  };

  if (isLoading) {
    return <SectionLoader text="Loading settings..." />;
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Update Site Settings
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Logo Section */}
        <div className="flex items-center gap-6 mb-4">
          <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200">
            {logoPreview ? (
              <img
                src={logoPreview}
                alt="Logo Preview"
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-gray-400 text-3xl font-bold">
                {formData.site_name?.charAt(0) || "E"}
              </span>
            )}
          </div>
          <div>
            <input
              type="file"
              id="logo"
              accept="image/*"
              onChange={handleLogoChange}
              className="hidden"
            />
            <label
              htmlFor="logo"
              className="inline-block px-4 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
            >
              Change Logo
            </label>
            <p className="text-xs text-gray-500 mt-2">
              PNG, JPG, GIF up to 5MB
            </p>
          </div>
        </div>

        {/* Form Fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
          <input
            type="text"
            name="site_name"
            value={formData.site_name}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            placeholder="Site Name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            placeholder="Phone"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            placeholder="Email"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            placeholder="Address"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Facebook</label>
              <input type="url" name="facebook_link" value={formData.facebook_link} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Instagram</label>
              <input type="url" name="instagram_link" value={formData.instagram_link} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
              <input type="url" name="linkedin_link" value={formData.linkedin_link} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
            {error?.data?.message || "Failed to update settings"}
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={isUpdating}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {isUpdating ? "Updating..." : "Update Settings"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/profile")}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateSettings;