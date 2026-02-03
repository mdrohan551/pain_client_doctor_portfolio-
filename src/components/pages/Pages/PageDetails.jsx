import htmlParser from "html-react-parser";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Clock,
  Edit,
  FileText,
  Share2,
  Trash,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useDeletePageMutation,
  useGetPageDetailsQuery,
} from "../../../store/services/pagesService";
import { SectionLoader } from "../../Common/Loader";

const PageDetails = () => {
  const { key } = useParams();
  const navigate = useNavigate();
  const { data: page, isLoading, error } = useGetPageDetailsQuery(key);
  const [deletePage, { isLoading: isDeleting }] = useDeletePageMutation();

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this page?")) {
      try {
        await deletePage(key).unwrap();
        navigate("/admin/pages");
      } catch (err) {
        console.error("Failed to delete page:", err);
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

  // Estimate reading time
  const estimateReadingTime = (content) => {
    if (!content) return "2 min";
    const textContent = content.replace(/<[^>]*>?/gm, '');
    const wordsPerMinute = 200;
    const words = textContent.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
  };

  if (isLoading) {
    return <SectionLoader text="Loading page..." />;
  }

  if (!page) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <FileText className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-3xl font-black text-gray-800 mb-4">
          Page Not Found
        </h2>
        <Link
          to="/admin/pages"
          className="text-primary-600 font-bold hover:underline flex items-center gap-2">
          <ArrowLeft size={18} /> Back to All Pages
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        {error?.data?.message || "Failed to load page details"}
      </div>
    );
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="inline-block bg-primary-100 px-4 py-2 rounded-full mb-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary-700">
            Page Content
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter leading-tight mb-6">
          {page.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-6">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">Key: {page.key}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">
              {formatDate(page.created_at)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">
              {estimateReadingTime(page.content)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Link
            to={`/admin/pages/update/${key}`}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-all">
            <Edit size={16} />
            Edit Page
          </Link>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600  transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
            <Trash size={16} />
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {/* Page Content */}
      <article
        className="
              
              
prose prose-slate max-w-none w-full break-words overflow-hidden
            
             prose-p:my-1 prose-p:leading-snug prose-p:text-sm
             prose-headings:mt-2 prose-headings:mb-1 
             prose-headings:text-slate-950 prose-headings:font-black
             prose-li:my-0
             prose-img:rounded-3xl prose-img:shadow-xl
             prose-a:text-primary-600 prose-a:font-bold
             prose-table:block prose-table:overflow-x-auto"
      >
        {/* Fixed: htmlParser instead of dangerouslySetInnerHTML */}
        {page.content ? htmlParser(page.content) : <p className="text-slate-400 italic">Technical specifications not available.</p>}
      </article>

      {/* Metadata Card */}
      <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">
          Page Information
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <FileText className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
              Key
            </span>
            <span className="text-sm font-semibold text-gray-800">
              {page.key}
            </span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <Calendar className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
              Created
            </span>
            <span className="text-sm font-semibold text-gray-800">
              {formatDate(page.created_at)}
            </span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <Clock className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
              Updated
            </span>
            <span className="text-sm font-semibold text-gray-800">
              {formatDate(page.updated_at)}
            </span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <BookOpen className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
              Read Time
            </span>
            <span className="text-sm font-semibold text-gray-800">
              {estimateReadingTime(page.content)}
            </span>
          </div>
        </div>

        {/* Additional Information */}
        {(page.short_description || page.keywords) && (
          <div className="mt-6 space-y-4">
            {page.short_description && (
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">
                  Short Description
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {page.short_description}
                </p>
              </div>
            )}
            {page.keywords && (
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">
                  Keywords
                </h4>
                <div className="flex flex-wrap gap-2">
                  {page.keywords.split(',').map((keyword, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                      {keyword.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageDetails;