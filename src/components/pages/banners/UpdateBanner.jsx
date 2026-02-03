import { ArrowLeft, Upload, Save, Image as ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useGetBannerDetailsQuery, useUpdateBannerMutation } from "../../../store/services/Banner";

const UpdateBanner = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: bannerData, isLoading: isFetching } = useGetBannerDetailsQuery(id);
  const [updateBanner, { isLoading: isUpdating }] = useUpdateBannerMutation();

  // Character limit configuration
  const TITLE_LIMIT = 60;

  const [formData, setFormData] = useState({ title: "", description: "", status: true, sort_order: 0 });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (bannerData) {
      setFormData({
        title: bannerData.title || "",
        description: bannerData.description || "",
        status: bannerData.status === true || bannerData.status == 1,
        sort_order: bannerData.sort_order || 0,
      });
      if (bannerData.image) setImagePreview(bannerData.image);
    }
  }, [bannerData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Restrict title input to the limit
    if (name === "title" && value.length > TITLE_LIMIT) return;

    setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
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
    const formDataObj = new FormData();
    formDataObj.append("title", formData.title);
    formDataObj.append("description", formData.description);
    formDataObj.append("status", formData.status ? "1" : "0");
    formDataObj.append("sort_order", formData.sort_order);
    formDataObj.append("_method", "PUT");
    if (imageFile) formDataObj.append("image", imageFile);

    try {
      await updateBanner({ id, formData: formDataObj }).unwrap();
      navigate("/admin/banner");
    } catch (err) {
      console.error(err);
    }
  };

  if (isFetching) return <div className="p-20 text-center text-primary-600 font-medium">Loading...</div>;

  return (
    <div className=" mx-auto p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <Link to="/admin/banner" className="p-2 hover:bg-gray-50 rounded-lg text-gray-500 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-800">Edit Banner</h1>
        </div>
        <button
          form="banner-form"
          type="submit"
          disabled={isUpdating}
          className="flex items-center cursor-pointer gap-2 px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all disabled:opacity-50"
        >
          <Save size={18} />
          {isUpdating ? "Saving..." : "Update Banner"}
        </button>
      </div>

      <form id="banner-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-semibold text-gray-700">Banner Title</label>
                  <span className={`text-[10px] font-medium ${formData.title.length >= TITLE_LIMIT ? 'text-red-500' : 'text-gray-400'}`}>
                    {formData.title.length} / {TITLE_LIMIT}
                  </span>
                </div>
                <input
                  type="text"
                  name="title"
                  maxLength={TITLE_LIMIT}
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
                  rows="5"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-primary-100 focus:border-primary-600 outline-none transition-all resize-none"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-gray-200">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Banner Image</label>
            <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-50 border-2 border-dashed border-gray-200 group">
              {imagePreview ? (
                <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <ImageIcon size={32} strokeWidth={1.5} />
                </div>
              )}
              <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                <Upload className="text-white" size={24} />
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
            </div>
            <p className="text-[11px] text-center text-gray-400 mt-3 font-medium uppercase tracking-wider">Click to change</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Sort Order</label>
              <input
                type="number"
                name="sort_order"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-primary-600 transition-all font-semibold"
                value={formData.sort_order}
                onChange={handleInputChange}
              />
            </div>
            <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-lg">
              <span className="text-sm font-bold text-gray-700">Published Status</span>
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

export default UpdateBanner;