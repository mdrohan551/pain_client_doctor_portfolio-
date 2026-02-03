import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Clock,
  Share2,
  Tag,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import htmlParser from "html-react-parser";
import {
  useGetAllBlogsQuery,
  useGetBlogDetailsQuery,
} from "../../../store/services/blogsService";
// Social Icons Import
import { FaFacebookF, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import AppointmentForm from "../../Appointment/AppointmentForm";
import Loader from "../../Common/Loader";
import { useSeo } from "../../SEO/useSeo";

const BlogDetailsPage = () => {
  const { id } = useParams();
  const { data: blog, isLoading } = useGetBlogDetailsQuery(id);
  const { data: allBlogsData } = useGetAllBlogsQuery({ count: 3 });

  const relatedBlogs =
    allBlogsData?.getAllBlogs
      ?.filter((b) => b.id !== parseInt(id) && b.slug !== id)
      .slice(0, 2) || [];

  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);


  // --- Dynamic SEO Implementation ---
  useSeo(
    blog ? `${blog.title} ` : "Loading Article...",
    blog?.short_description || "Read our latest blog post for expert medical insights.",
    blog?.keywords || "health, blog, medical, eye care",
    blog?.image || "loading"
  );
console.log(blog.image)

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const estimateReadingTime = (content) => {
    if (!content) return "2 min";
    const textContent = content.replace(/<[^>]*>?/gm, '');
    const wordsPerMinute = 200;
    const words = textContent.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog?.title,
          text: "Check out this article from Deepverse Lab",
          url: shareUrl,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("Link copied to clipboard!");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader size="lg" showBranding text="Loading article..." />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center">
          <BookOpen className="w-12 h-12 md:w-16 md:h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-black text-secondary-500 mb-4">
            Article Not Found
          </h2>
          <NavLink
            to="/blogs"
            className="text-primary-500 font-bold hover:underline flex items-center justify-center gap-2">
            <ArrowLeft size={18} /> Back to All Articles
          </NavLink>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">


      {/* Hero Section - Optimized for Mobile */}
      <div className="bg-white border-b mt-16 md:mt-20 border-gray-100">
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4 md:space-y-6">

            <div className="inline-block bg-primary-500/10 px-3 py-1.5 md:px-4 md:py-2 rounded-full">
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-primary-500">
                Eye Care Insights
              </span>
            </div>

            <h1 className="text-2xl md:text-5xl font-black text-gray-800 tracking-tighter leading-tight md:leading-tight">
              {blog?.title}
            </h1>

            <div className="flex flex-wrap items-center gap-y-4 gap-x-6 text-gray-400 pt-2">
              {blog?.author_name && (
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary-500/10 flex items-center justify-center">
                    <User className="w-4 h-4 md:w-5 md:h-5 text-primary-500" />
                  </div>
                  <div>
                    <span className="text-xs md:text-sm font-bold text-secondary-500 block leading-none">
                      {blog?.author_name}
                    </span>
                    <span className="text-[9px] md:text-[10px] uppercase tracking-widest">
                      Author
                    </span>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className="text-xs md:text-sm font-medium">
                  {formatDate(blog?.created_at)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className="text-xs md:text-sm font-medium">
                  {estimateReadingTime(blog?.content)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <main className="flex-1 container mx-auto w-full px-4 md:px-2 py-8 md:py-12">
        <div className="grid lg:grid-cols-12 gap-4 md:gap-4">

          {/* Main Content Area */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-8 space-y-6 md:space-y-8 overflow-hidden">

            {blog.image && (
              <div className="relative rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary-500/10 h-[220px] md:h-[450px]">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            )}

            <div className="bg-white rounded-2xl md:rounded-[2.5rem] p-5 md:p-5 shadow-sm border border-gray-100">
              <div className="              
                            
              
prose prose-slate max-w-none w-full wrap-break-word break-after-page overflow-hidden
            
              prose-p:leading-snug prose-p:text-sm
             prose-headings:mt-2 prose-headings:mb-1 
             prose-headings:text-slate-950 prose-headings:font-black
             prose-li:my-0
             prose-img:rounded-3xl prose-img:shadow-xl
             prose-a:text-primary-600 prose-a:font-bold
             prose-table:block prose-table:overflow-x-auto">
                {htmlParser(blog.content || "")}
              </div>

              {/* Tags & Share */}
              <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-gray-100 space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-2 mr-1">
                    <Tag size={16} className="text-primary-500" />
                    <span className="text-xs md:text-sm font-bold text-secondary-500">Tags:</span>
                  </div>
                  {(Array.isArray(blog.keywords)
                    ? blog.keywords
                    : (blog.keywords || "Health, EyeCare, Medical").split(',')
                  ).map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-50 text-gray-500 text-[10px] md:text-xs font-bold rounded-full border border-gray-100">
                      #{tag.trim()}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gray-50 p-5 md:p-6 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white shadow-lg">
                      <Share2 size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-secondary-500 uppercase tracking-tight leading-none">Enjoyed it?</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Share with friends</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 md:gap-3">
                    <button onClick={handleNativeShare} className="flex-1 sm:flex-none h-10 w-10 flex items-center justify-center bg-white text-secondary-500 hover:bg-primary-500 hover:text-white rounded-xl shadow-sm border border-gray-100 transition-all"><Share2 size={16} /></button>
                    <a href={`https://facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noreferrer" className="flex-1 sm:flex-none h-10 w-10 flex items-center justify-center bg-white text-[#1877F2] hover:bg-[#1877F2] hover:text-white rounded-xl border border-gray-100 transition-all"><FaFacebookF size={16} /></a>
                    <a href={`https://api.whatsapp.com/send?text=${shareUrl}`} target="_blank" rel="noreferrer" className="flex-1 sm:flex-none h-10 w-10 flex items-center justify-center bg-white text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-xl border border-gray-100 transition-all"><FaWhatsapp size={16} /></a>
                    <a href={`https://linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer" className="flex-1 sm:flex-none h-10 w-10 flex items-center justify-center bg-white text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white rounded-xl border border-gray-100 transition-all"><FaLinkedinIn size={16} /></a>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="lg:sticky lg:top-32 space-y-6">

              {blog.author_name && (
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 text-center shadow-sm">
                  <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center mb-4">
                    <User className="w-8 h-8 md:w-10 md:h-10 text-white" />
                  </div>
                  <h4 className="text-lg md:text-xl font-black text-secondary-500 mb-1">{blog.author_name}</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary-500 mb-4">Medical Expert</p>
                  <p className="text-gray-400 text-xs md:text-sm font-medium leading-relaxed">
                    Contributing expert at our eye hospital, dedicated to vision care insights.
                  </p>
                </div>
              )}

              <div className="bg-primary-800 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden group">
                <BookOpen className="absolute -right-4 -top-4 w-20 h-20 text-white/5 rotate-12 transition-transform group-hover:scale-110" />
                <h4 className="text-lg md:text-xl font-bold mb-3 relative z-10">Need Expert Advice?</h4>
                <p className="text-white/70 text-xs md:text-sm mb-6 font-medium leading-relaxed relative z-10">
                  Book a consultation with our specialist doctors today.
                </p>
                <button
                  onClick={() => setAppointmentModalOpen(true)}
                  className="w-full bg-primary-500 hover:bg-white hover:text-secondary-500 py-3.5 md:py-4 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-all relative z-10">
                  Book Appointment
                </button>
              </div>

              {relatedBlogs.length > 0 && (
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm">
                  <h4 className="text-base md:text-lg font-black text-secondary-500 mb-6">Related Articles</h4>
                  <div className="space-y-4">
                    {relatedBlogs.map((relatedBlog) => (
                      <NavLink key={relatedBlog.id} to={`/blogs/${relatedBlog.id}`} className="block group">
                        <div className="flex gap-4">
                          <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50">
                            {relatedBlog.image ? (
                              <img src={relatedBlog.image} alt={relatedBlog.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center"><BookOpen className="w-6 h-6 text-primary-500/40" /></div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-bold text-secondary-500 text-xs md:text-sm group-hover:text-primary-500 transition-colors line-clamp-2 leading-snug">
                              {relatedBlog.title}
                            </h5>
                            <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mt-1">
                              {formatDate(relatedBlog.created_at)}
                            </p>
                          </div>
                        </div>
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>

      <AppointmentForm isOpen={appointmentModalOpen} onClose={() => setAppointmentModalOpen(false)} />

    </div>
  );
};

export default BlogDetailsPage;