import {
  Activity,
  ArrowLeft,
  Calendar,
  Edit,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useGetServiceDetailsQuery } from "../../../store/services/servicesService";
import { SectionLoader } from "../../Common/Loader";

const ServiceDetails = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useGetServiceDetailsQuery(id);
  console.log(data)
  if (isLoading) {
    return <SectionLoader text="Loading service details..." />;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        Error loading service details: {error.message}
      </div>
    );
  }

  const service = data;

  if (!service) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Activity className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-3xl font-black text-gray-800 mb-4">
          Service Not Found
        </h2>
        <Link
          to="/admin/services"
          className="text-primary-600 font-bold hover:underline flex items-center gap-2">
          <ArrowLeft size={18} /> Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl md:text-5xl font-black text-gray-900 tracking-tighter leading-tight">
              {service.title}
            </h1>
            <p className="text-gray-500 mt-3 text-sm font-medium">
              Service Details
            </p>
          </div>

          {/* Edit Button */}
          <Link
            to={`/admin/services/update/${id}`}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600   transition-all flex-shrink-0">
            <Edit size={16} />
            Edit Service
          </Link>
        </div>
      </div>

      {/* Featured Image */}
      {service.image && (
        <div className="relative rounded-[2.5rem] overflow-hidden h-[400px] mb-8">
          <img
            src={`${service?.image}`}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}

      {/* Overview Card */}
      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-gray-100 mb-8">
        <h3 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
          <Activity className="text-primary-600" /> Overview
        </h3>
        <p className="text-gray-600 leading-relaxed text-lg font-medium">
          {service.description || (
            <span className="text-gray-400 italic">
              No description provided
            </span>
          )}
        </p>

        {service.details && (
          <div className="mt-10 pt-10 border-t border-gray-100">
            <h3 className="text-xl font-black text-gray-900 mb-4">
              Service Details
            </h3>
            <div className="prose prose-lg max-w-none text-gray-600 font-medium leading-relaxed">
              {service.details}
            </div>
          </div>
        )}
      </div>

      {/* Service Info Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Status Card */}
        <div className="bg-white rounded-[2rem] p-8 border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center">
              <ShieldCheck className="text-primary-600" />
            </div>
            <div>
              <h5 className="font-black text-gray-900 text-sm">Status</h5>
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                Current Availability
              </p>
            </div>
          </div>
          <span
            className={`inline-flex px-4 py-2 rounded-full text-sm font-bold ${
              service.status
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}>
            {service.status ? "Active" : "Inactive"}
          </span>
        </div>

        {/* Metadata Card */}
        <div className="bg-white rounded-[2rem] p-8 border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center">
              <Calendar className="text-primary-600" />
            </div>
            <div>
              <h5 className="font-black text-gray-900 text-sm">Timeline</h5>
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                Service History
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {service.created_at && (
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Created
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  {new Date(service.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            )}
            {service.updated_at && (
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Last Updated
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  {new Date(service.updated_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* URL Slug Card */}
      <div className="bg-white rounded-[2rem] p-8 border border-gray-100">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center">
            <Zap className="text-primary-600" />
          </div>
          <div>
            <h5 className="font-black text-gray-900 text-sm">URL Slug</h5>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              Public Route
            </p>
          </div>
        </div>
        <code className="text-sm font-mono bg-gray-50 text-primary-700 px-4 py-3 rounded-xl inline-block border border-gray-200">
          /services/{service.slug}
        </code>
      </div>
    </div>
  );
};

export default ServiceDetails;
