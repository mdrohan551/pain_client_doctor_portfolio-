import { Edit, Trash2, Plus, Search, Eye, EyeOff, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
    useDeleteBannerMutation,
    useGetAllBannersQuery,
    useUpdateBannerStatusMutation
} from "../../../store/services/Banner";
import Table from "../../Common/Table"; 

const BannerList = () => {
    const [params, setParams] = useState({ 
        page: 1, 
        count: 7, 
        search: "",
        sortBy: "sort_order",
        sortOrder: "asc" 
    });

    const { data, isLoading, error } = useGetAllBannersQuery(params);
    const [updateStatus, { isLoading: isUpdating }] = useUpdateBannerStatusMutation();
    const [deleteBanner] = useDeleteBannerMutation();

    const [statusModal, setStatusModal] = useState({ show: false, banner: null });

    const banners = data?.getAllBanners || [];
    const totalItems = data?.totalCount || 0;

    // Search handler
    const handleSearch = (e) => {
        setParams(prev => ({ ...prev, search: e.target.value, page: 1 }));
    };

    const clearSearch = () => {
        setParams(prev => ({ ...prev, search: "", page: 1 }));
    };

    const handleStatusToggle = async () => {
        const { banner } = statusModal;
        try {
            const nextStatus = banner.status ? 0 : 1; 
            await updateStatus({ id: banner.id, status: nextStatus }).unwrap();
            setStatusModal({ show: false, banner: null });
        } catch (err) {
            console.error("Failed to update status:", err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this banner?")) {
            try {
                await deleteBanner(id).unwrap();
            } catch (err) {
                console.error("Delete failed:", err);
            }
        }
    };

    const columns = [
        {
            key: "sort_order",
            title: "Order",
            dataIndex: "sort_order",
            render: (value) => <span className="font-bold">#{value}</span>
        },
        {
            key: "image",
            title: "Preview",
            dataIndex: "image",
            render: (src) => (
                <div className="w-20 h-12 rounded-lg overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                    <img src={src} alt="Banner" className="w-full h-full object-cover" />
                </div>
            )
        },
        {
            key: "title",
            title: "Content Details",
            dataIndex: "title",
            render: (value, record) => (
                <div>
                    <div className="font-medium text-gray-800">{value}</div>
                    <div className="text-xs text-gray-400 line-clamp-1">{record.description}</div>
                </div>
            )
        },
        {
            key: "status",
            title: "Visibility",
            dataIndex: "status",
            render: (status, record) => {
                const isActive = status === 1 || status === true;
                return (
                    <button
                        onClick={() => setStatusModal({ show: true, banner: record })}
                        className="cursor-pointer px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all border"
                        style={{
                            backgroundColor: isActive ? "#ECFDF5" : "#FEF2F2",
                            color: isActive ? "#065F46" : "#991B1B",
                            borderColor: isActive ? "rgba(16,185,129,0.2)" : "rgba(220,38,38,0.2)"
                        }}
                    >
                        {isActive ? "Public" : "Hidden"}
                    </button>
                );
            }
        },
        {
            key: "actions",
            title: "Action",
            render: (record) => (
                <div className="flex gap-2 justify-end">
                    <Link
                        to={`/admin/banner/${record.id}`}
                        className="p-1.5 cursor-pointer hover:bg-gray-100 rounded text-gray-500 hover:text-black transition-colors"
                        title="View Details"
                    >
                        <Eye size={16} />
                    </Link>

                    <Link
                        to={`/admin/banner/update/${record.id}`}
                        className="p-1.5 cursor-pointer hover:bg-primary-50 rounded text-black hover:text-primary-600 transition-colors"
                        title="Edit"
                    >
                        <Edit size={16} />
                    </Link>
                    <button
                        onClick={() => handleDelete(record.id)}
                        className="p-1.5 cursor-pointer hover:bg-red-50 rounded text-red-500 hover:text-red-500 transition-colors"
                        title="Delete"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="max-w-full min-h-screen mx-auto bg-white p-6">
            {/* Header Section */}
            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Hero Banners</h1>
                    <p className="text-gray-600 mt-1">Manage homepage slides </p>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* Search Input Box */}
                    <div className="relative w-full sm:w-72 group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-600 transition-colors" size={18} />
                        <input 
                            type="text"
                            placeholder="Search banners..."
                            value={params.search}
                            onChange={handleSearch}
                            className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:bg-white focus:ring-2 focus:ring-primary-100 focus:border-primary-600 transition-all text-sm"
                        />
                        {params.search && (
                            <button 
                                onClick={clearSearch}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>

                    <Link 
                        to="/admin/banner/add" 
                        className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all font-semibold text-sm shadow-sm"
                    >
                        <Plus size={18} strokeWidth={2.5} /> Add Banner
                    </Link>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">
                    {error?.data?.message || "Failed to fetch banners"}
                </div>
            )}

            <Table
                columns={columns}
                data={banners}
                totalItems={totalItems}
                pageSize={params.count}
                loading={isLoading}
                emptyMessage="No banners found"
                queryConfig={params}
                setQueryConfig={setParams}
            />

            {/* Modal remains unchanged */}
            {statusModal.show && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div 
                        className="absolute inset-0 bg-gray-900/40 backdrop-blur-[2px] animate-in fade-in duration-200"
                        onClick={() => setStatusModal({ show: false, banner: null })}
                    ></div>
                    
                    <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-2xl p-6 animate-in zoom-in duration-200 text-center">
                        <div className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center mb-4 ${
                            statusModal.banner?.status ? "bg-red-50 text-red-500" : "bg-green-50 text-green-500"
                        }`}>
                            {statusModal.banner?.status ? <EyeOff size={28} /> : <Eye size={28} />}
                        </div>

                        <h2 className="text-xl font-bold text-gray-800 mb-2">
                            Change Visibility?
                        </h2>
                        <p className="text-gray-500 text-sm mb-6">
                            Are you sure you want to make <span className="font-semibold text-gray-700">"{statusModal.banner?.title}"</span> {statusModal.banner?.status ? "hidden" : "public"}?
                        </p>

                        <div className="flex gap-3">
                            <button 
                                onClick={() => setStatusModal({ show: false, banner: null })}
                                className="cursor-pointer flex-1 py-2.5 bg-gray-100 text-gray-600 font-semibold rounded-lg hover:bg-gray-200 transition-all"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleStatusToggle}
                                disabled={isUpdating}
                                className={`cursor-pointer flex-1 py-2.5 text-white font-semibold rounded-lg transition-all ${
                                    statusModal.banner?.status ? "bg-red-500 hover:bg-red-600" : "bg-primary-600 hover:bg-primary-700"
                                }`}
                            >
                                {isUpdating ? "Updating..." : "Yes, Confirm"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BannerList;