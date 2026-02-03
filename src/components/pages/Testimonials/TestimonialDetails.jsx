import { ArrowLeft, Edit, Star, Trash, User } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useDeleteTestimonialMutation,
  useGetTestimonialDetailsQuery,
} from "../../../store/services/testimonialsService";
import { SectionLoader } from "../../Common/Loader";

const TestimonialDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: testimonial, isLoading, error } = useGetTestimonialDetailsQuery(id);
  const [deleteTestimonial, { isLoading: isDeleting }] = useDeleteTestimonialMutation();

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      try {
        await deleteTestimonial(id).unwrap();
        navigate("/admin/testimonials");
      } catch (err) {
        console.error("Failed to delete testimonial:", err);
      }
    }
  };

  // Format date helper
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
    return <SectionLoader text="Loading testimonial..." />;
  }

  if (!testimonial) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <User className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-3xl font-black text-gray-800 mb-4">
          Testimonial Not Found
        </h2>
        <Link
          to="/admin/testimonials"
          className="text-primary-600 font-bold hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={18} /> Back to All Testimonials
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        Error: {error?.data?.message || error?.message || "Failed to load testimonial"}
      </div>
    );
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl  lg:text-2xl font-bold text-gray-800">Testimonial Details</h1>
        <p className="text-gray-600 mt-1 text-sm lg:text-xs">View testimonial information</p>
      </div>
      {/* Content Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
        {/* Header with Image and Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6 pb-6 border-b border-gray-200">
          <div className="flex items-center sm:items-start gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
              <img
                src={testimonial?.img || "/images/default-avatar.jpg"}
                alt={testimonial?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1">
                {testimonial?.name}
              </h2>
              <div className="flex items-center mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={`${i < testimonial?.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                        }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-xs md:text-sm text-gray-600">
                  {testimonial?.rating}/5
                </span>
              </div>
              <span
                className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${testimonial?.status
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                  }`}
              >
                {testimonial?.status ? "Active" : "Inactive"}
              </span>
            </div>
          </div>

          {/* Action Buttons - Full width on mobile */}
          <div className="flex gap-2 w-full md:w-auto">
            <Link
              to={`/admin/testimonials/update/${testimonial?.id}`}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm"
            >
              <Edit size={16} />
              Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 text-sm"
            >
              <Trash size={16} />
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-3">
            Testimonial
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg italic">
            <p className="text-gray-800 leading-relaxed text-sm md:text-base">
              "{testimonial?.description}"
            </p>
          </div>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm text-gray-600 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">Created:</span>
            {formatDate(testimonial?.created_at)}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">Updated:</span>
            {formatDate(testimonial?.updated_at)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialDetails;