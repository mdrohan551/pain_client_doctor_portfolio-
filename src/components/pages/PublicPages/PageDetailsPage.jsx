import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Calendar, User, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import htmlParser from "html-react-parser";
import { useGetPageDetailsQuery } from "../../../store/services/pagesService";

// React Icons Import
import { FaFacebookF, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";

import AppointmentForm from "../../Appointment/AppointmentForm";
import Loader from "../../Common/Loader";
import { useSeo } from "../../SEO/useSeo";
import { useGetSettingsQuery } from "../../../store/services/settingsService";

const PageDetailsPage = () => {
  const { key } = useParams();
  const { data: page, isLoading } = useGetPageDetailsQuery(key);
  const { settings } = useGetSettingsQuery()
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);

  // Dynamic SEO Integration
  useSeo(
    page ? `${page.title} ` : "Loading...",
    page?.short_description || "Detailed information page.",
    page?.keywords || "medical, care, doctor",
    settings?.logo || "Loading..."
  );

  // Web Share System
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: page?.title,
          text: page?.short_description,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric", month: "long", year: "numeric",
    });
  };

  if (isLoading) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <Loader size="lg" showBranding text="Syncing data..." />
    </div>
  );

  if (!page) return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 text-center">
      <div className="max-w-md">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <BookOpen className="w-10 h-10 text-slate-200" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Record Not Found</h2>
        <NavLink to="/" className="text-primary-500 font-bold flex items-center justify-center gap-2">
          <ArrowLeft size={18} /> Return to Directory
        </NavLink>
      </div>
    </div>
  );

  const shareUrl = encodeURIComponent(window.location.href);
  const shareTitle = encodeURIComponent(page.title);

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-primary-50 selection:text-primary-600 overflow-x-hidden">

      {/* Hero Header */}
      <header className="pt-28 md:pt-40 pb-12 md:pb-16 border-b border-slate-100 bg-[#fcfdfe]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-12 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-11 lg:col-span-9 space-y-6 md:space-y-8"
            >
              {/* Breadcrumb & Badges */}
              <div className="flex flex-wrap items-center gap-3 md:gap-4">
                <span className="text-primary-600 bg-primary-50 text-[10px] md:text-xs px-3 py-1 font-mono rounded-md border border-primary-100">
                  <NavLink to="/" className="hover:underline">home</NavLink> / {key}
                </span>

                <span className="px-3 py-1 bg-slate-900 text-white text-[9px] md:text-[10px] font-black uppercase tracking-widest rounded-md">
                  Official Page
                </span>

                <div className="hidden md:block h-px w-8 bg-slate-200" />

                <span className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Ref: {key?.toUpperCase()}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-7xl font-black text-slate-950 tracking-tighter leading-[1.1] md:leading-[0.95]">
                {page.title}<span className="text-primary-500">.</span>
              </h1>

              {/* Short Description */}
              {page.short_description && (
                <p className="text-sm md:text-xl text-slate-500 font-medium leading-relaxed tracking-tight border-l-4 border-primary-500 pl-5 md:pl-6 max-w-3xl">
                  {page.short_description}
                </p>
              )}

              {/* Info & Button Section */}
              <div className="space-y-8 pt-2">
                {/* Metadata: Date & Verification */}
                <div className="flex flex-wrap items-center gap-6 md:gap-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                      <Calendar size={16} className="text-slate-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Released</p>
                      <p className="text-sm font-bold text-slate-900">{formatDate(page.created_at)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                      <User size={16} className="text-slate-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Verification</p>
                      <p className="text-sm font-bold text-slate-900">Medical Board Sync</p>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="w-fit">
                  <button
                    onClick={() => setAppointmentModalOpen(true)}
                    className="w-full cursor-pointer text-white bg-primary-500 py-4 px-8 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary-600 transition-all active:scale-95 shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2"
                  >
                    Get Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto w-full px-6 py-5">
        <div className="grid lg:grid-cols-12 gap-10 items-start">

          {/* Center: Dynamic Content */}
          <div className="lg:col-span-12">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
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
            </motion.article>

            {page.keywords && (
              <div className="mt-5 pt-5 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-2">Index Keywords:</span>
                  {page.keywords.split(',').map((tag, i) => (
                    <span key={i} className="px-4 py-1.5 bg-slate-50 text-slate-500 rounded-full text-xs font-bold border border-slate-100 hover:bg-primary-50 hover:text-primary-600 transition-colors cursor-default">
                      #{tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Left: Social Action Bar */}
          <div className="hidden lg:block lg:col-span-12">
            <div className="sticky top-40 flex gap-5 items-center">
              <button
                onClick={handleNativeShare}
                className="p-3 rounded-full border border-slate-100 text-slate-400 hover:text-primary-500 hover:border-primary-100 transition-all bg-white"
                title="Share Page"
              >
                <Share2 size={20} />
              </button>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-full border border-slate-100 text-slate-400 hover:text-[#1877F2] hover:border-[#1877F2]/20 transition-all bg-white"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href={`https://api.whatsapp.com/send?text=${shareTitle}%20${shareUrl}`}
                target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-full border border-slate-100 text-slate-400 hover:text-[#25D366] hover:border-[#25D366]/20 transition-all bg-white"
              >
                <FaWhatsapp size={18} />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-full border border-slate-100 text-slate-400 hover:text-[#0A66C2] hover:border-[#0A66C2]/20 transition-all bg-white"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>
        </div>
      </main >
      <AppointmentForm isOpen={appointmentModalOpen} onClose={() => setAppointmentModalOpen(false)} />
    </div >
  );
};

export default PageDetailsPage;