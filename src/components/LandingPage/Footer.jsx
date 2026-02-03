import { PhoneIcon } from 'lucide-react';
import React, { useMemo, useState } from 'react'; 
import { BiEnvelope } from 'react-icons/bi';
import { FaFacebookF, FaArrowRight, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useGetSettingsQuery } from '../../store/services/settingsService';
import { useGetAllPagesQuery } from '../../store/services/pagesService';

const Footer = () => {
  const navigate = useNavigate();
  const [footerEmail, setFooterEmail] = useState(""); 

  const { data: settingsData, isLoading: settingsLoading } = useGetSettingsQuery();
  const settings = settingsData?.data || settingsData || {};

  const { data: allPages, isLoading: pagesLoading } = useGetAllPagesQuery();

  const dynamicPages = useMemo(() => {
    const fetchedData = allPages?.getAllPages || allPages?.data || allPages || [];
    if (Array.isArray(fetchedData) && fetchedData.length > 0) {
      return fetchedData;
    }
    const cachedData = localStorage.getItem("nav_pages_cache");
    return cachedData ? JSON.parse(cachedData) : [];
  }, [allPages]);

  // Newsletter Submit Handle
  const handleNewsletterSubmit = () => {
    if (footerEmail.trim()) {
      navigate('/contact', { state: { email: footerEmail } });
      setFooterEmail(""); 
    } else {
      navigate('/contact');
    }
  };

  return (
    <footer className="pt-10 md:pt-20 px-0 md:px-0 pb-0">
      {settingsLoading || pagesLoading ? (
        <div className="bg-[#1a1a1a] rounded-t-3xl py-12 md:py-16 animate-pulse">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row justify-between items-center border-b border-gray-800 pb-12 mb-12 gap-8">
              <div className="h-10 bg-gray-800 rounded-lg w-64"></div>
              <div className="h-12 bg-gray-800 rounded-full w-full max-w-md"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-4">
                  <div className="h-6 bg-gray-800 rounded w-32 mb-6"></div>
                  <div className="h-4 bg-gray-800 rounded w-full"></div>
                  <div className="h-4 bg-gray-800 rounded w-5/6"></div>
                  <div className="h-4 bg-gray-800 rounded w-4/6"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#1a1a1a] text-white rounded-t-3xl py-12 md:py-16 px-10">
          <div className="container mx-auto px-6 md:px-0">
            {/* Top Section: CTA & Newsletter */}
            <div className="flex flex-col lg:flex-row justify-between items-center lg:items-center border-b border-gray-800 pb-12 mb-12 gap-8 text-center lg:text-left">
              <h2 className="text-[28px] md:text-[45px] font-bold leading-tight max-w-xl">
                {settings?.site_name || "Care Lab"}
              </h2>

              <div className="relative w-full max-w-md">
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full bg-white text-gray-800 py-4 px-6 rounded-full outline-none pr-16 text-sm md:text-base"
                />
                <button 
                  onClick={handleNewsletterSubmit}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1a1a1a] p-3 rounded-full hover:bg-[#4194ff] transition-all cursor-pointer"
                >
                  <FaArrowRight size={18} className="text-white" />
                </button>
              </div>
            </div>

            {/* Middle Section: Links Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 text-center sm:text-left">
              {/* Brand Info */}
              <div className="flex flex-col items-center sm:items-start">
                <div className="flex items-center gap-2 mb-6">
                  <img
                    src={settings?.logo || "/images/logo.svg"}
                    alt={settings?.site_name || "logo"}
                    className="h-10 md:h-17 w-auto brightness-0 invert"
                  />
                </div>
                <p className="text-gray-400 text-[14px] md:text-[15px] leading-relaxed mb-8 max-w-xs">
                  {settings?.site_name || "Deepverse"} provides exceptional healthcare services with state-of-the-art technology and experienced professionals.
                </p>

                {/* Social Links */}
                <div className="flex gap-4">
                  {settings?.facebook_link && (
                    <a href={settings.facebook_link} target="_blank" rel="noreferrer" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#4194ff] transition-all text-white">
                      <FaFacebookF />
                    </a>
                  )}
                  {settings?.linkedin_link && (
                    <a href={settings.linkedin_link} target="_blank" rel="noreferrer" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#4194ff] transition-all text-white">
                      <FaLinkedinIn />
                    </a>
                  )}
                  {settings?.instagram_link && (
                    <a href={settings.instagram_link} target="_blank" rel="noreferrer" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#4194ff] transition-all text-white">
                      <FaInstagram />
                    </a>
                  )}
                  <a href={`tel:${settings?.phone || "#"}`} className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#4194ff] transition-all text-white">
                    <PhoneIcon size={18} />
                  </a>
                  <a href={`mailto:${settings?.email || "#"}`} className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#4194ff] transition-all text-white">
                    <BiEnvelope />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg md:text-xl font-bold mb-6">Quick Link</h4>
                <ul className="space-y-3 md:space-y-4 text-gray-400">
                  <li><Link to="/" className="hover:text-white transition-colors text-sm md:text-base">Home</Link></li>
                  <li><Link to="/services" className="hover:text-white transition-colors text-sm md:text-base">Service</Link></li>
                  <li><Link to="/blogs" className="hover:text-white transition-colors text-sm md:text-base">Blog</Link></li>
                  <li><Link to="/contact" className="hover:text-white transition-colors text-sm md:text-base">Contact Us</Link></li>
                </ul>
              </div>

              {/* Dynamic Pages */}
              <div>
                <h4 className="text-lg md:text-xl font-bold mb-6">Pages</h4>
                <ul className="space-y-3 md:space-y-4 text-gray-400">
                  {dynamicPages.length > 0 ? (
                    dynamicPages.map((page) => (
                      <li key={page.id}>
                        <Link to={`/pages/${page.key}`} className="hover:text-white transition-colors text-sm md:text-base line-clamp-1">
                          {page.title}
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="text-xs text-gray-600">No pages found</li>
                  )}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg md:text-xl font-bold mb-6">Contact Us</h4>
                <ul className="space-y-3 md:space-y-4 text-gray-400">
                  <li className="text-sm md:text-base">{settings?.phone || "+1-555-123-4567"}</li>
                  <li className="text-sm md:text-base break-all">{settings?.email || "info@example.com"}</li>
                  <li className="text-sm md:text-base leading-relaxed">{settings?.address || "Medical District, USA"}</li>
                </ul>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-xs md:text-sm">
              <p className="px-2">
                &copy; {new Date().getFullYear()} {settings?.site_name || "WhitenX"}. All rights reserved. |
                Powered by <a href="https://www.deepverselab.com/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#4194ff] font-medium ml-1">DeepVerse Lab</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;