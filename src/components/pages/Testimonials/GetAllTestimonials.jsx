import { Edit, Eye, Plus, Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useDeleteTestimonialMutation,
  useGetAllTestimonialsQuery,
} from "../../../store/services/testimonialsService";
import Table from "../../Common/Table";

const GetAllTestimonials = () => {
  const [queryConfig, setQueryConfig] = useState({
    page: 1,
    count: 10,
    search: "",
    sortBy: "created_at",
    sortOrder: "desc",
  });

  const { data, isLoading, error } = useGetAllTestimonialsQuery({
    page: queryConfig.page,
    count: queryConfig.count,
  });

  const [deleteTestimonial] = useDeleteTestimonialMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      try {
        await deleteTestimonial(id).unwrap();
      } catch (err) {
        console.error("Failed to delete testimonial:", err);
      }
    }
  };

  // Extract data from API response
  const testimonials = data?.getAllTestimonials || [];
  const totalItems = data?.totalCount || 0;

  const columns = [
    {
      key: "img",
      title: "Image",
      dataIndex: "img",
      render: (img, record) => (
        <img
          src={img || "/images/default-avatar.jpg"}
          alt={record.name}
          className="w-16 h-16 rounded-full object-cover"
        />
      ),
    },
    {
      key: "name",
      title: "Name",
      dataIndex: "name",
      render: (value, record) => (
        <Link to={`/admin/testimonials/${record.id}`} className="font-medium hover:text-primary-600">
          {value}
        </Link>
      ),
    },
    {
      key: "description",
      title: "Description",
      dataIndex: "description",
      render: (value) => (
        <span className="text-gray-600 truncate max-w-xs block" title={value}>
          {value?.substring(0, 50) || "N/A"}
          {value && value.length > 50 ? "..." : ""}
        </span>
      ),
    },
    {
      key: "rating",
      title: "Rating",
      dataIndex: "rating",
      render: (rating) => (
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-sm ${
                i < rating ? "text-yellow-400" : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
          <span className="ml-1 text-sm text-gray-500">({rating}/5)</span>
        </div>
      ),
    },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      render: (status) => (
        <span
          className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
            status ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {status ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Action",
      render: (testimonial) => {
        return (
          <div className="flex gap-2">
            <Link
              to={`/admin/testimonials/${testimonial.id}`}
              className="p-1 cursor-pointer hover:bg-gray-100 rounded text-gray-600"
              title="View"
            >
              <Eye size={16} />
            </Link>
            <Link
              to={`/admin/testimonials/update/${testimonial.id}`}
              className="p-1 cursor-pointer hover:bg-blue-50 rounded text-blue-500"
              title="Edit"
            >
              <Edit size={16} />
            </Link>
            <button
              onClick={() => handleDelete(testimonial.id)}
              className="p-1 cursor-pointer hover:bg-red-50 rounded text-red-500 hover:text-red-700"
              title="Delete"
            >
              <Trash size={16} />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-gray-800">Testimonials</h1>
          <p className="text-gray-600 mt-1 text-sm lg:text-md">Manage customer testimonials</p>
        </div>
        <Link
          to="/admin/testimonials/add"
          className="flex items-center text-[0.7rem] lg:text-xl gap-2 px-2 lg:px-4 py-2 bg-primary-500 text-white rounded-lg transition-all"
        >
          <Plus size={20} />
          Add new
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error?.data?.message || error?.message || "Failed to fetch testimonials"}
        </div>
      )}

      <Table
        columns={columns}
        data={testimonials}
        totalItems={totalItems}
        pageSize={queryConfig.count}
        loading={isLoading}
        emptyMessage="No testimonials found"
        queryConfig={queryConfig}
        setQueryConfig={setQueryConfig}
      />
    </div>
  );
};

export default GetAllTestimonials;