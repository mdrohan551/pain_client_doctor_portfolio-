import { ArrowLeft, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAddTestimonialMutation } from "../../../store/services/testimonialsService";

const AddTestimonial = () => {
    const navigate = useNavigate();
    const [addTestimonial, { isLoading, error }] = useAddTestimonialMutation();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        rating: 5,
        status: true,
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    // Helper to get the first error message for a specific field
    const getFieldError = (fieldName) => {
        return error?.data?.errors?.[fieldName]?.[0];
    };

    // Helper to get all error messages for a specific field (e.g., for images)
    const getFieldErrors = (fieldName) => {
        return error?.data?.errors?.[fieldName] || [];
    };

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
        submitData.append("name", formData.name);
        submitData.append("description", formData.description);
        submitData.append("rating", formData.rating);
        submitData.append("status", formData.status ? "1" : "0");

        if (imageFile) {
            submitData.append("img", imageFile);
        }

        try {
            await addTestimonial(submitData).unwrap();
            navigate("/admin/testimonials");
        } catch (err) {
            console.error("Failed to add testimonial:", err);
        }
    };

    return (
        <div className="max-w-full min-h-screen mx-auto bg-white p-4">
            <div className="mb-6">
                <Link to="/admin/testimonials" className="flex items-center gap-2 text-gray-500 hover:text-primary-600 mb-2">
                    <ArrowLeft size={18} /> Back to List
                </Link>
                <h1 className="text-2xl font-bold text-gray-800">Add New Testimonial</h1>
                <p className="text-gray-600 mt-1">Fill in the details below</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Global Error Alert (Network errors or non-validation errors) */}
                    {error && !error.data?.errors && (
                        <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-lg border border-red-100">
                            <AlertCircle size={18} />
                            <p className="text-sm font-medium">{error?.data?.message || "Something went wrong"}</p>
                        </div>
                    )}

                    {/* Image Upload Section */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Profile Image
                        </label>
                        <div className="flex items-start gap-4">
                            <div className={`relative w-24 h-24 rounded-full overflow-hidden border-2 ${getFieldErrors('img').length > 0 ? 'border-red-300' : 'border-primary-100'}`}>
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                                        <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                )}
                            </div>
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
                                    className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm ${getFieldErrors('img').length > 0 ? 'border-red-500 text-red-600' : 'border-gray-300 text-gray-700'}`}
                                >
                                    Choose Image
                                </label>

                                {/* Rendering multiple validation errors for image */}
                                {getFieldErrors('img').length > 0 ? (
                                    <div className="mt-2 space-y-1">
                                        {getFieldErrors('img').map((msg, index) => (
                                            <p key={index} className="text-[11px] text-red-500 font-medium flex items-center gap-1">
                                                <span className="w-1 h-1 bg-red-500 rounded-full"></span> {msg}
                                            </p>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-gray-500 mt-2">PNG, JPG, GIF up to 2MB</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Name Input */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-all ${getFieldError('name') ? 'border-red-500 focus:ring-red-100' : 'border-gray-300 focus:ring-primary-100 focus:border-primary-500'}`}
                            placeholder="Customer name"
                        />
                        {getFieldError('name') && <p className="text-xs text-red-500 mt-1 font-medium">{getFieldError('name')}</p>}
                    </div>

                    {/* Description Textarea */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            required
                            rows={4}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-all ${getFieldError('description') ? 'border-red-500 focus:ring-red-100' : 'border-gray-300 focus:ring-primary-100 focus:border-primary-500'}`}
                            placeholder="Customer testimonial..."
                        />
                        {getFieldError('description') && <p className="text-xs text-red-500 mt-1 font-medium">{getFieldError('description')}</p>}
                    </div>

                    {/* Rating & Status */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Rating <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="rating"
                                value={formData.rating}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500"
                            >
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <option key={num} value={num}>
                                        {num} Star{num > 1 ? "s" : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                Status
                            </label>
                            <div className="flex items-center space-x-6">
                                <label className="flex items-center cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="status"
                                        checked={formData.status === true}
                                        onChange={() => setFormData(prev => ({ ...prev, status: true }))}
                                        className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300"
                                    />
                                    <span className="ml-2 text-sm text-gray-700 group-hover:text-primary-600 transition-colors">Active</span>
                                </label>
                                <label className="flex items-center cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="status"
                                        checked={formData.status === false}
                                        onChange={() => setFormData(prev => ({ ...prev, status: false }))}
                                        className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300"
                                    />
                                    <span className="ml-2 text-sm text-gray-700 group-hover:text-primary-600 transition-colors">Inactive</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-100">
                        <Link
                            to="/admin/testimonials"
                            className="px-2 lg:px-6 text-sm lg:text-md py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-2 lg:px-6 text-sm lg:text-md py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                        >
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Processing...
                                </span>
                            ) : "Create Testimonial"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTestimonial;