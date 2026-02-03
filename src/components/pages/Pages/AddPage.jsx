import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ReactQuill, { Quill } from "react-quill-new";
import ImageResize from 'quill-image-resize-module-react';
import "react-quill-new/dist/quill.snow.css";
import { useAddPageMutation } from "../../../store/services/pagesService";
Quill.register('modules/imageResize', ImageResize);
const AddPage = () => {
  const navigate = useNavigate();
  const [addPage, { isLoading, error }] = useAddPageMutation();

  const [formData, setFormData] = useState({
    key: "",
    title: "",
    short_description: "",
    content: "",
    keywords: "",
  });

  // Define Toolbar for ReactQuill
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
    imageResize: {
      parrent: 'div',
      modules: ['Resize', 'DisplaySize', 'Toolbar'], // Toolbar is essential for alignment
      toolbarStyles: {
        backgroundColor: '#111',
        border: 'none',
        color: 'white'
      },
    },
    // Adding Clipboard for better drag-drop handling
    clipboard: {
      matchVisual: false,
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addPage(
        formData
      ).unwrap();
      navigate("/admin/pages");
    } catch (err) {
      console.error("Failed to add page:", err);
    }
  };

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Add New Page</h1>
        <p className="text-gray-600 mt-1">Fill in the details below</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Key */}
          <div>
            <label
              htmlFor="key"
              className="block text-sm font-medium text-gray-700 mb-2">
              Page Key <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="key"
              name="key"
              value={formData.key}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g., about-us, contact, privacy-policy"
            />
            <p className="text-xs text-gray-500 mt-1">
              Unique identifier for the page (used in URLs)
            </p>
          </div>

          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter page title"
            />
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
              Short Description
            </label>
            <textarea
              name="short_description"
              value={formData.short_description}
              onChange={handleInputChange}
              maxLength={150}
              rows={4}
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none transition-all bg-slate-50/50 ${formData.short_description.length >= 150
                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                : "border-slate-200 focus:ring-2 focus:ring-primary-500"
                }`}
              placeholder="Max 150 characters..."
            />
            <div className="flex justify-between mt-1">
              {formData.short_description.length >= 150 && (
                <span className="text-[10px] font-bold text-red-500 uppercase italic">Limit Reached!</span>
              )}
              <p className={`text-[10px] font-black uppercase ml-auto tracking-tighter ${formData.short_description.length >= 150 ? "text-red-500" : "text-slate-400"
                }`}>
                {formData.short_description.length} / 150 Characters
              </p>
            </div>
          </div>

          {/* Keywords */}
          <div>
            <label
              htmlFor="keywords"
              className="block text-sm font-medium text-gray-700 mb-2">
              Keywords
            </label>
            <input
              type="text"
              id="keywords"
              name="keywords"
              value={formData.keywords}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g., terms, conditions, agreement, services"
            />
            <p className="text-xs text-gray-500 mt-1">
              Comma-separated keywords for SEO
            </p>
          </div>

          {/* Content Section */}
          <div className="w-full">
            <label
              htmlFor="content"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Content <span className="text-red-500">*</span>
            </label>
            <div className=" mb-25 ">
              <ReactQuill
                theme="snow"
                value={formData.content}
                onChange={(value) => setFormData((prev) => ({ ...prev, content: value }))}
                modules={modules}
                className="h-60 md:h-60 w-full 
    [&_.ql-editor_img]:cursor-move 
    [&_.ql-editor_img]:inline-block
    [&_.ql-editor]:select-text
    [&_.ql-container]:!border-gray-200
    [&_.ql-container]:rounded-b-lg 
    [&_.ql-toolbar]:rounded-t-lg
    prose prose-slate max-w-none"
                placeholder="Write your page content here..."
              />
            </div>
          </div>
          {/* Error Display */}
          {error && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
              <p className="font-bold">Error:</p>
              <p>{error?.data?.message || "Something went wrong"}</p>
              <ul className="list-disc ml-5 mt-1 text-sm">
                {error?.data?.errors && Object.values(error.data.errors).map((errArr, i) => (
                  <li key={i}>{errArr[0]}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Submit Buttons */}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
              {isLoading ? "Adding..." : "Add Page"}
            </button>
            <Link
              to="/admin/pages"
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPage;