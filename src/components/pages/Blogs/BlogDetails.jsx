import htmlParser from "html-react-parser";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Clock,
  Edit,
  Share2,
  Trash,
  User,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useDeleteBlogMutation,
  useGetBlogDetailsQuery,
} from "../../../store/services/blogsService";
import { SectionLoader } from "../../Common/Loader";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: blog, isLoading, error } = useGetBlogDetailsQuery(id);
  const [deleteBlog, { isLoading: isDeleting }] = useDeleteBlogMutation();

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await deleteBlog(id).unwrap();
        navigate("/admin/blogs");
      } catch (err) {
        console.error("Failed to delete blog:", err);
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
    return <SectionLoader text="Loading article..." />;
  }

  if (!blog) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <BookOpen className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-3xl font-black text-gray-800 mb-4">
          Article Not Found
        </h2>
        <Link
          to="/admin/blogs"
          className="text-primary-600 font-bold hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={18} /> Back to All Blogs
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        {error?.data?.message || "Failed to load blog details"}
      </div>
    );
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="inline-block bg-primary-100 px-4 py-2 rounded-full mb-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary-700">
            Eye Care Insights
          </span>
        </div>

        <h1 className="text-xl md:text-5xl font-black text-gray-900 tracking-tighter leading-tight mb-6">
          {blog.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-6">
          {blog.author_name && (
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <User className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <span className="text-sm font-bold text-gray-900 block">
                  {blog.author_name}
                </span>
                <span className="text-[10px] uppercase tracking-widest">
                  Author
                </span>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">
              {formatDate(blog.created_at)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">
              {estimateReadingTime(blog.content)}
            </span>
          </div>
          {blog.keywords && (Array.isArray(blog.keywords) ? blog.keywords.length > 0 : blog.keywords.length > 0) && (
            <div className=" space-y-0">

              


              <div className="flex flex-wrap gap-2">
                {(Array.isArray(blog.keywords)
                  ? blog.keywords
                  : blog.keywords.split(',')
                ).map((keyword, index) => (
                  <span
                    key={index}
                    className="group relative flex items-center px-3 py-1 bg-white border border-gray-100 text-gray-600 text-xs font-medium rounded-full shadow-sm hover:border-primary-200 hover:text-primary-600 transition-all duration-300 cursor-default"
                  >

                    <span className="text-primary-300 mr-1 group-hover:text-primary-500">#</span>
                    {keyword.trim()}


                    <div className="absolute inset-0 bg-primary-500/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Link
            to={`/admin/blogs/update/${id}`}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-all"
          >
            <Edit size={16} />
            Edit Blog
          </Link>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Trash size={16} />
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {/* Featured Image (Main Cover) */}
      {blog.image && (
        <div className="relative rounded-[2.5rem] overflow-hidden h-[400px] mb-8">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}

      {/* Article Content - FIXED OVERFLOW */}
      <article className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-gray-100 mb-8 w-full max-w-full overflow-hidden">

        {/* CSS CLASSES EXPLAINED:
            1. w-full max-w-full: Ensures container doesn't grow beyond screen.
            2. break-words: Breaks normal long words.
            3. [&_a]:break-all: Forces long URLs/links to break line.
            4. [&_img]:max-w-full: Prevents images from causing scroll.
        */}
        <div className="              
              
prose prose-slate max-w-none w-full break-words overflow-hidden
            
             prose-p:my-1 prose-p:leading-snug prose-p:text-sm
             prose-headings:mt-2 prose-headings:mb-1 
             prose-headings:text-slate-950 prose-headings:font-black
             prose-li:my-0
             prose-img:rounded-3xl prose-img:shadow-xl
             prose-a:text-primary-600 prose-a:font-bold
             prose-table:block prose-table:overflow-x-auto">

          {htmlParser(blog.content || "")}

        </div>


      </article>

      {/* Metadata Card (Same as before) */}
      <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100">
        {/* ... (Your metadata code remains unchanged) ... */}
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">
          Article Information
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <Calendar className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Created</span>
            <span className="text-sm font-semibold text-gray-800">{formatDate(blog.created_at)}</span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <Clock className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Updated</span>
            <span className="text-sm font-semibold text-gray-800">{formatDate(blog.updated_at)}</span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <BookOpen className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Read Time</span>
            <span className="text-sm font-semibold text-gray-800">{estimateReadingTime(blog.content)}</span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Status</span>
            <span className="text-sm font-semibold text-green-600">Published</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;