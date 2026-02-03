import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAddBlogMutation } from "../../../store/services/blogsService";

// 1. Import Quill
import ReactQuill, { Quill } from "react-quill-new";
import ImageResize from 'quill-image-resize-module-react';
import "react-quill-new/dist/quill.snow.css";
Quill.register('modules/imageResize', ImageResize);

const AddBlog = () => {
  const navigate = useNavigate();
  const [addBlog, { isLoading, error }] = useAddBlogMutation();

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    keywords: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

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
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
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
    submitData.append("content", formData.content);

    // Process keywords
    const keywordsArray = formData.keywords
      .split(',')
      .map(k => k.trim())
      .filter(k => k);
    submitData.append("keywords", JSON.stringify(keywordsArray));

    if (imageFile) {
      submitData.append("image", imageFile);
    }

    try {
      await addBlog(submitData).unwrap();
      navigate("/admin/blogs");
    } catch (err) {
      console.error("Failed to add blog:", err);
    }
  };

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Add New Blog</h1>
        <p className="text-gray-600 mt-1">Fill in the details below</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload - No Changes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blog Image
            </label>
            <div className="flex items-start gap-4">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-32 h-24 rounded-lg object-cover border-2 border-gray-200"
                />
              ) : (
                <div className="w-32 h-24 rounded-lg bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300"></div>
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
                  Choose Image
                </label>
                <p className="text-xs text-gray-500 mt-2">
                  PNG, JPG, GIF up to 10MB
                </p>
              </div>
            </div>
          </div>

          {/* Title - No Changes */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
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
              placeholder="Enter blog title"
            />
          </div>

          {/* Slug - No Changes */}
          <div>
            <label
              htmlFor="slug"
              className="hidden text-sm font-medium text-gray-700 mb-2"
            >
              Slug <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="slug"
              name="slug"
              value={formData.slug}
              onChange={handleInputChange}
              required
              className="w-full hidden px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="blog-url-slug"
            />
          </div>

          {/* 3. Content - REPLACED WITH REACT QUILL */}
          <div>
            <label
              htmlFor="content"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Content <span className="text-red-500">*</span>
            </label>

            {/* Added container for height styling */}
            <div className="h-64 mb-20">
              <ReactQuill
                theme="snow"
                value={formData.content}
                onChange={(value) => setFormData((prev) => ({ ...prev, content: value }))}
                modules={modules}
                className="h-60 md:h-70 w-full 
               [&_.ql-editor_img]:cursor-move 
               [&_.ql-editor_img]:inline-block
               [&_.ql-editor]:select-text
               [&_.ql-container]:!border-gray-200
               [&_.ql-container]:rounded-b-lg 
               [&_.ql-toolbar]:rounded-t-lg
               prose prose-slate max-w-none"
                place />
            </div>
          </div>

          {/* Keywords */}
          <div>
            <label
              htmlFor="keywords"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Keywords
            </label>
            <input
              type="text"
              id="keywords"
              name="keywords"
              value={formData.keywords}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="keyword1, keyword2, keyword3"
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter keywords separated by commas
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error?.data?.message || "Failed to add blog"}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? "Adding..." : "Add Blog"}
            </button>
            <Link
              to="/admin/blogs"
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBlog;