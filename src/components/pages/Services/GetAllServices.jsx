import { Eye, Plus, Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useDeleteServiceMutation,
  useGetAllServicesQuery,
} from "../../../store/services/servicesService";
import Table from "../../Common/Table";

const GetAllServices = () => {
  const [queryConfig, setQueryConfig] = useState({
    page: 1,
    count: 10,
    search: "",
    sortBy: "created_at",
    sortOrder: "desc",
  });

  const { data, isLoading, error } = useGetAllServicesQuery({
    page: queryConfig.page,
    count: queryConfig.count,
  });

  const [deleteService] = useDeleteServiceMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await deleteService(id).unwrap();
      } catch (err) {
        console.error("Failed to delete service:", err);
      }
    }
  };

  // Extract data from API response
  const services = data?.getAllServices || [];
  const totalItems = data?.totalCount || 0;

  const columns = [
    {
      key: "image",
      title: "Image",
      dataIndex: "image",
      render: (image, record) => (
        <img
          src={image || "/placeholder-service.png"}
          alt={record.title}
          className="w-10 h-10 rounded object-cover"
        />
      ),
    },
    {
      key: "title",
      title: "Title",
      dataIndex: "title",
      render: (value, record) => (
        <Link to={`/admin/services/${record.id}`} className=" font-medium">
          {value}
        </Link>
      ),
    },
    {
      key: "slug",
      title: "Slug",
      dataIndex: "slug",
    },
    {
      key: "description",
      title: "Description",
      dataIndex: "description",
      render: (value) =>
        value ? (
          <span className="line-clamp-2">{value}</span>
        ) : (
          <span className="text-gray-400">N/A</span>
        ),
    },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      render: (status) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            status ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}>
          {status ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Action",
      render: (service) => {
        return (
          <div className="flex gap-2">
            <Link
              to={`/admin/services/${service.id}`}
              className="p-1 cursor-pointer "
              title="View">
              <Eye size={16} />
            </Link>
            <Link
              to={`/admin/services/update/${service.id}`}
              className="p-1 cursor-pointer "
              title="Edit">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round">
                <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                <path d="m15 5 4 4" />
              </svg>
            </Link>
            <button
              onClick={() => handleDelete(service.id)}
              className="p-1 cursor-pointer hover:bg-red-50 rounded text-red-500 hover:text-red-700"
              title="Delete">
              <Trash size={16} />
            </button>
          </div>
        );
      },
    },
  ];

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        Error loading services: {error.message}
      </div>
    );
  }

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Services</h1>
          <p className="text-gray-600 mt-1">Manage all services</p>
        </div>
        <Link
          to="/admin/services/add"
          className="flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg transition-all">
          <Plus size={20} />
          Add Service
        </Link>
      </div>

      <Table
        columns={columns}
        data={services}
        totalItems={totalItems}
        pageSize={queryConfig.count}
        loading={isLoading}
        emptyMessage="No services found"
        queryConfig={queryConfig}
        setQueryConfig={setQueryConfig}
      />
    </div>
  );
};

export default GetAllServices;
