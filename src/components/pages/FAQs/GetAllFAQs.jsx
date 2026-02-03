import { Edit, Eye, Plus, Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useDeleteFAQMutation,
  useGetAllFAQsQuery,
} from "../../../store/services/faqService";
import Table from "../../Common/Table";

const GetAllFAQs = () => {
  const [queryConfig, setQueryConfig] = useState({
    page: 1,
    count: 10,
    search: "",
    sortBy: "order",
    sortOrder: "asc",
  });

  const { data, isLoading, error } = useGetAllFAQsQuery({
    page: queryConfig.page,
    count: queryConfig.count,
  });

  const [deleteFAQ] = useDeleteFAQMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      try {
        await deleteFAQ(id).unwrap();
      } catch (err) {
        console.error("Failed to delete FAQ:", err);
      }
    }
  };

  // Extract data from API response
  const faqs = data?.getAllFaqs || [];
  const totalItems = data?.totalCount || 0;

  const columns = [
    {
      key: "order",
      title: "Order",
      dataIndex: "order",
      width: 80,
      render: (order, record, index) => (
        <span className="text-sm font-mono text-gray-600">
          {order || index + 1}
        </span>
      ),
    },
    {
      key: "question",
      title: "Question",
      dataIndex: "question",
      render: (value, record) => (
        <Link to={`/admin/faqs/${record.id}`} className="font-medium hover:text-primary-600">
          {value?.length > 60 ? `${value.substring(0, 60)}...` : value}
        </Link>
      ),
    },
    {
      key: "answer",
      title: "Answer",
      dataIndex: "answer",
      render: (value) => (
        <span className="text-gray-600 truncate max-w-xs block" title={value}>
          {value?.substring(0, 80) || "N/A"}
          {value && value.length > 80 ? "..." : ""}
        </span>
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
      render: (faq) => {
        return (
          <div className="flex gap-2">
            <Link
              to={`/admin/faqs/${faq.id}`}
              className="p-1 cursor-pointer hover:bg-gray-100 rounded text-gray-600"
              title="View"
            >
              <Eye size={16} />
            </Link>
            <Link
              to={`/admin/faqs/update/${faq.id}`}
              className="p-1 cursor-pointer hover:bg-blue-50 rounded text-blue-500"
              title="Edit"
            >
              <Edit size={16} />
            </Link>
            <button
              onClick={() => handleDelete(faq.id)}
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
          <h1 className="text-2xl font-bold text-gray-800">FAQs</h1>
          <p className="text-gray-600 mt-1 text-[0.8rem] lg:text-md">Manage frequently asked questions</p>
        </div>
        <Link
          to="/admin/faqs/add"
          className="flex items-center gap-2 px-2 lg:px-4 text-[0.7rem] lg:text-md py-2 bg-primary-500 text-white rounded-lg transition-all"
        >
          <Plus size={20} />
          Add FAQ
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error?.data?.message || error?.message || "Failed to fetch FAQs"}
        </div>
      )}

      <Table
        columns={columns}
        data={faqs}
        totalItems={totalItems}
        pageSize={queryConfig.count}
        loading={isLoading}
        emptyMessage="No FAQs found"
        queryConfig={queryConfig}
        setQueryConfig={setQueryConfig}
      />
    </div>
  );
};

export default GetAllFAQs;