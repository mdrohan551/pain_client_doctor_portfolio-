import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, Sparkles, User, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { useGetAllBlogsQuery } from "../../../store/services/blogsService";
import AppointmentForm from "../../Appointment/AppointmentForm";
import { PageLoader } from "../../Common/Loader";
import Footer from "../../LandingPage/Footer";
import Header from "../../LandingPage/Header";

import { useSeo } from "../../SEO/useSeo";

const AllBlogsPage = () => {
  const { data, isLoading } = useGetAllBlogsQuery({ query: "all" });
  const blogs = data?.getAllBlogs || [];

  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);

  useSeo(
    "Medical Knowledge Hub | Health Articles & Tips",
    "Stay informed with the latest medical insights, clinical updates, and daily eye care tips curated by our expert ophthalmologists.",
    "health blog, eye care tips, medical insights, ophthalmology articles"
  );


  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const truncateContent = (content, maxLength = 120) => {
    if (!content) return "";
    const textContent = content.replace(/<[^>]*>?/gm, '');
    if (textContent.length <= maxLength) return textContent;
    return textContent.substring(0, maxLength).trim() + "...";
  };

  return (
    <div className="min-h-screen bg-gray-50/50">


      {/* Hero Section - Refined Design */}
      <section className="relative pt-30 lg:pt-40 pb-2 md:pb-10 overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary-500/5 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-primary-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-600">
                Medical Knowledge Hub
              </span>
            </div>

            <h1 className="text-2xl mb-2 font-medium md:text-5xl font-black text-secondary-500 tracking-tighter leading-[0.9]  gap-2 md:flex md:justify-center">
              Stay Informed. <br />
              <span className="text-primary-500 ">Live Better.</span>
            </h1>

            <p className="text-gray-500 text-sm md:text-xl mx-auto font-medium leading-relaxed">
              Explore professional insights, clinical updates, and daily eye care tips
              curated by our expert ophthalmologists.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid Section */}
      <main className="container mx-auto px-6 py-0 lg:py-20">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <PageLoader text="Syncing Latest Articles..." />
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-2xl font-bold text-secondary-500">No articles found</h3>
            <p className="text-gray-400 mt-2">Check back later for fresh updates.</p>
          </div>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.15 } },
            }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {blogs.map((blog, idx) => (
              <motion.article
                key={blog.id || idx}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 },
                }}
                className="group flex flex-col bg-white rounded-[2.5rem] border border-gray-100 hover:border-primary-500/30 transition-all duration-500 overflow-hidden"
              >
                {/* Image Section */}
                <div className="relative h-70 overflow-hidden p-3">

                  <div className="relative rounded-xl overflow-hidden aspect-[7/4] mb-8 bg-gray-100">
                    {blog.image ? (

                      <img
                        src={blog.image || `https://ui-avatars.com/api/?name=${blog?.name}&size=600&background=17AAB0&color=fff`}
                        alt={blog.name}
                        className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 scale-[1.05] group-hover:scale-100"
                      />


                    ) : (
                      <div className="w-full h-full bg-secondary-500 flex items-center justify-center">
                        <BookOpen className="w-12 h-12 text-white/20" />
                      </div>
                    )}

                    {/* Floating Date Tag */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/50">
                      <span className="text-[10px] font-bold text-secondary-500">
                        {formatDate(blog.created_at)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body Section */}
                <div className="p-8 pt-4 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-px flex-1 bg-gray-100" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-primary-500 bg-primary-50 px-2 py-0.5 rounded">
                      Article
                    </span>
                  </div>

                  <h3 className="text-md font-black text-secondary-500 mb-4 group-hover:text-primary-500 transition-colors leading-tight line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3">
                    {truncateContent(blog.content)}
                  </p>

                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="text-[11px] font-bold text-gray-500">
                        {blog.author_name || "Medical Team"}
                      </span>
                    </div>

                    <Link
                      to={`/blogs/${blog.id}`}
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary-500 text-white group-hover:bg-primary-500 group-hover:scale-110 transition-all duration-300"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </main>

      <AppointmentForm
        isOpen={appointmentModalOpen}
        onClose={() => setAppointmentModalOpen(false)}
      />

    </div>
  );
};

export default AllBlogsPage;