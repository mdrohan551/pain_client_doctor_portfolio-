import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";
import htmlParser from "html-react-parser";
import { useGetAllBlogsQuery } from "../../store/services/blogsService";
import { SectionLoader } from "../Common/Loader";

const Blogs = () => {
  const { data, isLoading } = useGetAllBlogsQuery({ count: 3 });
  const blogs = data?.getAllBlogs || [];

  // Format date helper
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Truncate content for preview
  const truncateContent = (content, maxLength = 120) => {
    if (!content) return "";
    // Strip HTML tags for accurate text truncation
    const textContent = content.replace(/<[^>]*>/g, '');
    if (textContent.length <= maxLength) return textContent;
    return textContent.substring(0, maxLength).trim() + "...";
  };

  if (isLoading)
    return (
      <section className="py-24">
        <SectionLoader />
      </section>
    );

  if (!blogs.length) return null;

  return (
    <section id="blogs" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#17AAB0] font-bold text-[10px] uppercase tracking-[0.3em] mb-3">
              Latest Insights
            </motion.p>
            <h2 className="text-4xl md:text-5xl font-black text-[#1D4D5F] tracking-tighter">
              Eye Health <span className="text-[#17AAB0]">Resources.</span>
            </h2>
          </div>
          <Link
            to="/blogs"
            className="group flex items-center gap-2 text-[#1D4D5F]/50 font-bold text-xs uppercase tracking-widest hover:text-[#17AAB0] transition-all mt-4 md:mt-0">
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.slice(0, 3).map((blog, idx) => (
            <motion.article
              key={blog.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-[#F8FAFB] rounded-[2rem] overflow-hidden border border-transparent hover:border-[#17AAB0]/20 hover:bg-white hover:shadow-xl transition-all duration-500">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                {blog.image ? (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#17AAB0]/20 to-[#1D4D5F]/20 flex items-center justify-center">
                    <BookOpen className="w-16 h-16 text-[#17AAB0]/30" />
                  </div>
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Category Tag */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#17AAB0]">
                    Eye Care
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 space-y-4">
                {/* Meta Info */}
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-[11px] font-bold">
                      {formatDate(blog.created_at)}
                    </span>
                  </div>
                  {blog.author_name && (
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span className="text-[11px] font-bold">
                        {blog.author_name}
                      </span>
                    </div>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-black text-[#1D4D5F] group-hover:text-[#17AAB0] transition-colors leading-tight line-clamp-2">
                  {blog.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                  {truncateContent(blog.content, 150)}
                </p>

                {/* Read More Link */}
                <Link
                  to={`/blogs/${blog.id}`}
                  className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#1D4D5F]/50 group-hover:text-[#17AAB0] transition-all pt-4">
                  Read Article
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-4 bg-[#F8FAFB] border border-gray-100 px-10 py-5 rounded-2xl text-[#1D4D5F] font-black text-xs uppercase tracking-widest shadow-sm hover:shadow-md hover:border-[#17AAB0]/20 transition-all group">
            Explore All Articles
            <div className="w-8 h-8 bg-[#17AAB0] rounded-full flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
              <ChevronRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
