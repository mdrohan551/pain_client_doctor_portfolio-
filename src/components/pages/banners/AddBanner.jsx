import { ArrowLeft, Upload, Save, Image as ImageIcon, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAddBannerMutation } from "../../../store/services/Banner";

const AddBanner = () => {
  const navigate = useNavigate();
  const [addBanner, { isLoading }] = useAddBannerMutation();

  // Character limit configuration
  const TITLE_LIMIT = 60; 

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: true,
    sort_order: 0,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Safety check for title length even if maxLength is bypassed
    if (name === "title" && value.length > TITLE_LIMIT) return;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      alert("Please upload an image");
      return;
    }

    const submitData = new FormData();
    submitData.append("title", formData.title);
    submitData.append("description", formData.description);
    submitData.append("status", formData.status ? "1" : "0");
    submitData.append("sort_order", formData.sort_order);
    submitData.append("image", imageFile);

    try {
      await addBanner(submitData).unwrap();
      navigate("/admin/banner");
    } catch (err) {
      alert(err?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className=" mx-auto p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <Link to="/admin/banner" className="p-2 hover:bg-gray-50 rounded-lg text-gray-500 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Create New Banner</h1>
            <p className="text-xs text-gray-500">Add a new slide to your homepage</p>
          </div>
        </div>
        <button
          form="banner-form"
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 cursor-pointer bg-primary-600 text-white rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all disabled:opacity-50"
        >
          <Save size={18} />
          {isLoading ? "Publishing..." : "Publish Banner"}
        </button>
      </div>

      <form id="banner-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content (Left) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-semibold text-gray-700">Banner Heading</label>
                  <span className={`text-[10px] font-medium ${formData.title.length >= TITLE_LIMIT ? 'text-red-500' : 'text-gray-400'}`}>
                    {formData.title.length} / {TITLE_LIMIT}
                  </span>
                </div>
                <input
                  type="text"
                  name="title"
                  maxLength={TITLE_LIMIT}
                  placeholder="e.g. Summer Collection 2026"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-primary-100 focus:border-primary-600 outline-none transition-all"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  rows="6"
                  placeholder="Enter banner message..."
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-primary-100 focus:border-primary-600 outline-none transition-all resize-none"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar (Right) */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-gray-200">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Banner Asset</label>
            <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-50 border-2 border-dashed border-gray-200 group flex items-center justify-center">
              {imagePreview ? (
                <>
                  <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                  <button 
                    type="button" 
                    onClick={() => { setImageFile(null); setImagePreview(null); }} 
                    className="absolute top-2 right-2 p-1.5 bg-red-500/90 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </>
              ) : (
                <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full hover:bg-gray-100/50 transition-colors">
                  <Upload className="text-gray-400 mb-2" size={28} />
                  <span className="text-xs font-medium text-gray-500">Upload Image</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
              )}
            </div>
            <p className="text-[10px] text-center text-gray-400 mt-3 font-medium uppercase">Recommended: 1920x1080px</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
              <input
                type="number"
                name="sort_order"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-primary-600 transition-all font-semibold"
                value={formData.sort_order}
                onChange={handleInputChange}
              />
            </div>
            <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-lg border border-gray-100">
              <span className="text-sm font-bold text-gray-700">Set Visible</span>
              <input
                type="checkbox"
                name="status"
                className="w-5 h-5 accent-primary-600 cursor-pointer"
                checked={formData.status}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};

export default AddBanner;