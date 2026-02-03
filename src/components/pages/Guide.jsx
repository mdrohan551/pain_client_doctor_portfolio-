import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Guide = () => {
    const [selectedImg, setSelectedImg] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [activeAlbum, setActiveAlbum] = useState([]);

    const sections = [
        { id: 'apoinmentF', label: 'Appointments status' },
        { id: 'appointments', label: 'Appointments' },
        { id: 'banners', label: 'Hero Banners' },
        { id: 'blogs', label: 'Blog Posts' },
        { id: 'doctors', label: 'Doctor Profiles' },
        { id: 'contacts', label: 'Contacts' },
        { id: 'others', label: 'Services & Pages' },
        { id: 'pagination', label: 'Pagination' },
    ];

    // Helper to open Lightbox
    const openLightbox = (imgList, index) => {
        setActiveAlbum(imgList);
        setCurrentIndex(index);
        setSelectedImg(imgList[index]);
    };

    // Manual slide controls
    const nextImg = (e) => {
        e.stopPropagation();
        const nextIdx = (currentIndex + 1) % activeAlbum.length;
        setCurrentIndex(nextIdx);
        setSelectedImg(activeAlbum[nextIdx]);
    };

    const prevImg = (e) => {
        e.stopPropagation();
        const prevIdx = (currentIndex - 1 + activeAlbum.length) % activeAlbum.length;
        setCurrentIndex(prevIdx);
        setSelectedImg(activeAlbum[prevIdx]);
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    // Reusable Image Component
    const GuideImage = ({ src, alt, album, index }) => (
        <img
            src={src}
            alt={alt}
            onClick={() => openLightbox(album, index)}
            className="rounded-lg border border-gray-200 w-full mb-4 cursor-zoom-in hover:opacity-90 transition-opacity"
        />
    );

    return (
        <div className="flex bg-gray-50 min-h-screen relative">
            {/* 1. LIGHTBOX MODAL */}
            {selectedImg && (
                <div
                    className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
                    onClick={() => setSelectedImg(null)}
                >
                    <button className="absolute top-5 right-5 text-white text-4xl">&times;</button>

                    {activeAlbum.length > 1 && (
                        <>
                            <button onClick={prevImg} className="absolute left-5 bg-white/10 hover:bg-white/20 text-white p-4 rounded-full transition-all">❮</button>
                            <button onClick={nextImg} className="absolute right-5 bg-white/10 hover:bg-white/20 text-white p-4 rounded-full transition-all">❯</button>
                        </>
                    )}

                    <div className="max-w-5xl max-h-[90vh] flex flex-col items-center">
                        <img src={selectedImg} className="max-w-full max-h-[80vh] object-contain rounded shadow-2xl" alt="Preview" />
                        <p className="text-white mt-4 font-medium bg-black/50 px-4 py-1 rounded-full">
                            {currentIndex + 1} / {activeAlbum.length}
                        </p>
                    </div>
                </div>
            )}

            {/* 2. SIDEBAR */}
            <aside className="w-64 bg-white border-r border-gray-200 sticky top-0 h-screen p-6 hidden lg:block overflow-y-auto">
                <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">Admin Guide</h2>
                <nav className="space-y-2">
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            onClick={() => scrollToSection(section.id)}
                            className="w-full text-left px-4 py-2 text-sm font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all"
                        >
                            {section.label}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* 3. MAIN CONTENT */}
            <main className="flex-1 p-8  mx-auto space-y-20">
                <header className="border-b border-gray-200 pb-8">
                    <div className="flex items-center gap-5">
                        <Link to="/admin" className='bg-primary-400 rounded-2xl px-3 py-2 text-white font-medium'>back to home</Link><h1 className="text-4xl font-extrabold text-gray-900 mb-2"> System Manual</h1>
                    </div>
                    <p className="text-gray-500 italic text-sm">Click any image to expand and slide manually.</p>
                </header>
                <section id="apoinmentF" className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">Doctors</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {["/help/bookError.png", "/help/bookPending.png", "/help/canellad.png", "/help/canellad2.png", "/help/confirm.png", "/help/confirm2.png"].map((img, i, arr) => (
                            <div key={img} className="bg-white p-4 rounded-xl border">
                                <GuideImage src={img} alt="Doctor" album={arr} index={i} />
                            </div>
                        ))}
                    </div>
                </section>
                {/* APPOINTMENTS */}
                <section id="appointments" className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">Appointments</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-bold mb-2">List View</h3>
                            <GuideImage src="/help/apoinment.png" alt="List" album={["/help/apoinment.png", "/help/apoinmetnD.png"]} index={0} />
                            <p className="text-xs text-gray-500">View and change status.</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-bold mb-2">Detail View</h3>
                            <GuideImage src="/help/apoinmetnD.png" alt="Detail" album={["/help/apoinment.png", "/help/apoinmetnD.png"]} index={1} />
                            <p className="text-xs text-gray-500">Read patient messages.</p>
                        </div>
                    </div>
                </section>

                {/* BANNERS */}
                <section id="banners" className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">Hero Banners</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {["/help/bannerup2.png","/help/bannermodal.png","/help/bannermodal2.png","/help/BannerAd.png", "/help/bannersAll.png", "/help/BannerRead.png", "/help/Bannerup.png"].map((img, i, arr) => (
                            <div key={img} className="bg-white p-4 rounded-xl border">
                                <GuideImage src={img} alt="Banner" album={arr} index={i} />
                                <p className="text-xs text-gray-500 italic">Manage homepage sliders.</p>
                            </div>
                        ))}
                    </div>
                </section>


                {/* BLOGS */}
                <section id="blogs" className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">Blog Management</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {["/help/BlogAd.png", "/help/BlogAll.png", "/help/blogup.png"].map((img, i, arr) => (
                            <div key={img} className="bg-white p-4 rounded-xl border">
                                <GuideImage src={img} alt="Blog" album={arr} index={i} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* DOCTORS */}
                <section id="doctors" className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">Doctors</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {["/help/doctorAd.png", "/help/doctorAll.png", "/help/doctorup.png"].map((img, i, arr) => (
                            <div key={img} className="bg-white p-4 rounded-xl border">
                                <GuideImage src={img} alt="Doctor" album={arr} index={i} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* CONTACTS */}
                <section id="contacts">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4 mb-6">Contact Inquiries</h2>
                    <div className="bg-white p-6 rounded-xl border">
                        <GuideImage src="/help/contactD.png" alt="Contact" album={["/help/contactD.png"]} index={0} />
                        <p className="text-sm text-gray-600">Reply to patient emails directly from here.</p>
                    </div>
                </section>

                {/* OTHERS */}
                <section id="others" className="space-y-10 pb-20">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">Services, FAQs & Pagination</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-xl border">
                            <h3 className="font-bold mb-4">FAQ & Services</h3>
                            {["/help/FaqAd.png", "/help/servicesAd.png", "/help/servicesAll.png"].map((img, i, arr) => (
                                <GuideImage key={img} src={img} alt="Misc" album={arr} index={i} />
                            ))}
                        </div>
                        <div className="bg-white p-6 rounded-xl border">
                            <h3 className="font-bold mb-4">Pages & Systems</h3>
                            {["/help/pagesAll.png", "/help/pagesD.png", "/help/paginationAll.png", "/help/TestiAdd.png", "/help/TestiError.png"].map((img, i, arr) => (
                                <GuideImage key={img} src={img} alt="Pages" album={arr} index={i} />
                            ))}
                        </div>
                    </div>
                </section>
                {/* --- 6. SERVICES, FAQS & PAGINATION SECTION --- */}
                <section id="pagination" className="space-y-10 pb-20">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">
                        Services, FAQs & Pagination
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Pagination Card */}
                        <div className="bg-white p-6 rounded-xl border shadow-sm">
                            <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                                Pagination Guide
                            </h3>
                            {/* Clickable Image Component */}
                            <GuideImage
                                src="/help/paginationAll.png"
                                alt="Pagination System"
                                index={0}
                            />
                            <p className="text-sm text-gray-500 mt-2">
                                Use the numbers at the bottom to navigate through large lists of data efficiently.
                            </p>
                        </div>


                    </div>
                </section>
            </main>
        </div>
    );
};

export default Guide;