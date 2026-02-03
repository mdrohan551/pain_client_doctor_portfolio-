import { useParams, Link, useNavigate } from "react-router-dom";
import {
    ChevronLeft,
    Calendar,
    Layers,
    Image as ImageIcon,
    Clock,
    Edit,
    ExternalLink,
    ShieldCheck,
    History
} from "lucide-react";
import { useGetBannerDetailsQuery } from "../../../store/services/Banner";

const BannerDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: banner, isLoading, error } = useGetBannerDetailsQuery(id);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[500px]">
                <div className="relative w-16 h-16">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-primary-100 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-primary-600 rounded-full border-t-transparent animate-spin"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto mt-20 p-8 bg-red-50 rounded-3xl text-center border border-red-100">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <ShieldCheck className="text-red-500" size={32} />
                </div>
                <h2 className="text-xl font-bold text-red-800 mb-2">Banner Not Found</h2>
                <p className="text-red-600/70 mb-6">{error?.data?.message || "The banner you are looking for might have been removed."}</p>
                <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-all shadow-lg shadow-red-200">
                    <ChevronLeft size={20} /> Go Back
                </button>
            </div>
        );
    }

    const isActive = banner?.status === 1 || banner?.status === true;

    return (
        <div className=" mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
            {/* Top Navigation & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all shadow-sm group"
                    >
                        <ChevronLeft size={22} className="text-gray-600 group-hover:-translate-x-0.5 transition-transform" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Banner Intelligence</h1>
                        <p className="text-sm text-gray-500 font-medium">Deep insights and preview for Banner #{id}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Link
                        to={`/admin/banner/update/${id}`}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl hover:bg-black transition-all font-bold text-sm shadow-xl shadow-gray-200"
                    >
                        <Edit size={16} /> Edit Data
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Visual Preview Section */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="relative rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl bg-gray-100 group">
                        <img
                            src={banner?.image}
                            alt={banner?.title}
                            className="w-full h-auto min-h-[300px] max-h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Glass Badge */}
                        <div className="absolute top-6 left-6">
                            <div className={`backdrop-blur-xl border border-white/30 px-5 py-2 rounded-2xl flex items-center gap-2 shadow-2xl ${isActive ? "bg-emerald-500/20 text-emerald-100" : "bg-red-500/20 text-red-100"
                                }`}>
                                <div className={`w-2 h-2 rounded-full animate-pulse ${isActive ? "bg-emerald-400" : "bg-red-400"}`}></div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                                    {isActive ? "System Online" : "System Offline"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <ImageIcon size={120} />
                        </div>
                        <div className="relative">
                            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 rounded-lg text-[10px] font-black uppercase tracking-widest mb-6">
                                Narrative Content
                            </span>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-[1.1]">
                                {banner?.title}
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed max-w-2xl font-medium">
                                {banner?.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Intelligence Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                    {/* Status Card */}
                    <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm space-y-8">
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                            <Layers size={14} className="text-primary-600" /> Infrastructure
                        </h3>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between group">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Queue Priority</p>
                                    <p className="font-bold text-gray-800">Slider Index #{banner?.sort_order}</p>
                                </div>
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <Layers size={20} />
                                </div>
                            </div>

                            <div className="flex items-center justify-between group">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Created on</p>
                                    <p className="font-bold text-gray-800">
                                        {new Date(banner?.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </p>
                                </div>
                                <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl group-hover:bg-orange-600 group-hover:text-white transition-all">
                                    <Calendar size={20} />
                                </div>
                            </div>

                            <div className="flex items-center justify-between group">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Last Sync</p>
                                    <p className="font-bold text-gray-800">
                                        {new Date(banner?.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
                                    </p>
                                </div>
                                <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl group-hover:bg-purple-600 group-hover:text-white transition-all">
                                    <History size={20} />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <Link to="/" className="w-full py-4 bg-gray-50 border border-gray-200 text-gray-600 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                                <ExternalLink size={14} /> View on Website
                            </Link>
                        </div>
                    </div>

                    {/* Meta Card */}
                    <div className="bg-gradient-to-br from-gray-900 to-black rounded-[2rem] p-8 text-white relative overflow-hidden">
                        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-600 rounded-full blur-[80px] opacity-20"></div>
                        <h4 className="text-[10px] font-black text-primary-400 uppercase tracking-[0.2em] mb-4">
                            Optimization Tip
                        </h4>
                        <p className="text-gray-400 text-xs leading-relaxed font-medium">
                            Images with <span className="text-white">1920x1080px</span> resolution perform best. Ensure text is centered to maintain visibility across mobile devices.
                        </p>
                        <div className="mt-6 flex gap-2">
                            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                                <div className="w-full h-full bg-primary-500"></div>
                            </div>
                            <div className="flex-1 h-1 bg-white/10 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BannerDetails;