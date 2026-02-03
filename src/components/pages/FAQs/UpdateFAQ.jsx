import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  useGetFAQDetailsQuery,
  useUpdateFAQMutation,
} from "../../../store/services/faqService";
import { SectionLoader } from "../../Common/Loader";

const UpdateFAQ = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: faq, isLoading } = useGetFAQDetailsQuery(id);
  const [updateFAQ, { isLoading: isUpdating, error: backendError }] = useUpdateFAQMutation();

  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    status: true,
    order: 1,
  });

  const [frontendErrors, setFrontendErrors] = useState({});

  useEffect(() => {
    if (faq) {
      setFormData({
        question: faq.question || "",
        answer: faq.answer || "",
        status: faq.status ?? true,
        order: faq.order || 1,
      });
    }
  }, [faq]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear specific frontend error when user modifies the field
    if (frontendErrors[name]) {
      setFrontendErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.question.trim()) errors.question = "Question is required";
    if (!formData.answer.trim()) {
      errors.answer = "Answer is required";
    } else if (formData.answer.length < 10) {
      errors.answer = "Answer must be at least 10 characters";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Frontend Validation
    const validationResults = validateForm();
    if (Object.keys(validationResults).length > 0) {
      setFrontendErrors(validationResults);
      return;
    }

    try {
      await updateFAQ({ id, ...formData }).unwrap();
      navigate("/admin/faqs");
    } catch (err) {
      console.error("Failed to update FAQ:", err);
    }
  };

  if (isLoading) {
    return <SectionLoader text="Loading FAQ..." />;
  }

  // Extract Backend Validation Errors
  const backendValidationErrors = backendError?.data?.errors || {};

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      <div className="mb-6 flex items-center gap-4">
        <Link to="/admin/faqs" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Update FAQ</h1>
          <p className="text-gray-600 mt-1">Update FAQ information</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Question Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Question <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="question"
              value={formData.question}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 ${
                frontendErrors.question || backendValidationErrors.question 
                ? "border-red-500" 
                : "border-gray-300"
              }`}
              placeholder="Enter the frequently asked question..."
            />
            {frontendErrors.question && (
              <p className="mt-1 text-xs text-red-600 font-medium">{frontendErrors.question}</p>
            )}
            {backendValidationErrors.question && !frontendErrors.question && (
              <p className="mt-1 text-xs text-red-600 font-medium">{backendValidationErrors.question[0]}</p>
            )}
          </div>

          {/* Answer Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Answer <span className="text-red-500">*</span>
            </label>
            <textarea
              name="answer"
              value={formData.answer}
              onChange={handleInputChange}
              rows={6}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 ${
                frontendErrors.answer || backendValidationErrors.answer 
                ? "border-red-500" 
                : "border-gray-300"
              }`}
              placeholder="Provide a comprehensive answer..."
            />
            {frontendErrors.answer && (
              <p className="mt-1 text-xs text-red-600 font-medium">{frontendErrors.answer}</p>
            )}
            {backendValidationErrors.answer && !frontendErrors.answer && (
              <p className="mt-1 text-xs text-red-600 font-medium">{backendValidationErrors.answer[0]}</p>
            )}
          </div>

          {/* Order & Status Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Display Order
              </label>
              <input
                type="number"
                name="order"
                value={formData.order}
                onChange={handleInputChange}
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <div className="flex items-center space-x-6">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    checked={formData.status === true}
                    onChange={() => setFormData(prev => ({ ...prev, status: true }))}
                    className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">Active</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    checked={formData.status === false}
                    onChange={() => setFormData(prev => ({ ...prev, status: false }))}
                    className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">Inactive</span>
                </label>
              </div>
            </div>
          </div>

          {/* General Error (Non-validation) */}
          {backendError && !backendError.data?.errors && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg border border-red-100">
              {backendError?.data?.message || "Failed to update FAQ"}
            </div>
          )}

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-4 pt-4 border-t border-gray-200">
            <Link
              to="/admin/faqs"
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isUpdating}
              className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isUpdating ? "Updating..." : "Update FAQ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateFAQ;