import { ArrowLeft, Edit, HelpCircle, Trash } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useDeleteFAQMutation,
  useGetFAQDetailsQuery,
} from "../../../store/services/faqService";
import { SectionLoader } from "../../Common/Loader";

const FAQDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: faq, isLoading, error } = useGetFAQDetailsQuery(id);
  const [deleteFAQ, { isLoading: isDeleting }] = useDeleteFAQMutation();

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      try {
        await deleteFAQ(id).unwrap();
        navigate("/admin/faqs");
      } catch (err) {
        console.error("Failed to delete FAQ:", err);
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  if (isLoading) {
    return <SectionLoader text="Loading FAQ..." />;
  }

  if (!faq) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <HelpCircle className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-2xl md:text-3xl font-black text-gray-800 mb-4">
          FAQ Not Found
        </h2>
        <Link
          to="/admin/faqs"
          className="text-primary-600 font-bold hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={18} /> Back to All FAQs
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mx-4">
        Error: {error?.data?.message || error?.message || "Failed to load FAQ"}
      </div>
    );
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white p-4 md:p-0">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">FAQ Details</h1>
        <p className="text-gray-600 mt-1">View FAQ information</p>
      </div>

      {/* Content Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
        {/* Header with Status and Actions - Fixed for responsiveness */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-gray-200">
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <span
              className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                faq?.status
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {faq?.status ? "Active" : "Inactive"}
            </span>
            <span className="text-sm text-gray-500 font-medium">
              Order: {faq?.order || "Not set"}
            </span>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <Link
              to={`/admin/faqs/update/${faq?.id}`}
              className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm font-semibold"
            >
              <Edit size={16} />
              Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 text-sm font-semibold"
            >
              <Trash size={16} />
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>

        {/* Question */}
        <div className="mb-6">
          <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-3 uppercase tracking-wider text-[11px] text-gray-400">
            Question
          </h3>
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <h4 className="text-base md:text-lg font-bold text-gray-800 leading-snug">
              {faq?.question}
            </h4>
          </div>
        </div>

        {/* Answer */}
        <div className="mb-6">
          <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-3 uppercase tracking-wider text-[11px] text-gray-400">
            Answer
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm md:text-base font-medium">
              {faq?.answer}
            </div>
          </div>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm text-gray-500 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-700">Created:</span>
            {formatDate(faq?.created_at)}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-700">Updated:</span>
            {formatDate(faq?.updated_at)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQDetails;