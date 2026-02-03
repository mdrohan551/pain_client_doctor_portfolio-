import { Edit, Eye, Plus, Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useDeletePageMutation,
  useGetAllPagesQuery,
} from "../../../store/services/pagesService";
import Table from "../../Common/Table";

const GetAllPages = () => {
  const [queryConfig, setQueryConfig] = useState({
    page: 1,
    count: 10,
    search: "",
    sortBy: "created_at",
    sortOrder: "desc",
  });

  const { data, isLoading, error } = useGetAllPagesQuery({
    page: queryConfig.page,
    count: queryConfig.count,
  });

  const [deletePage] = useDeletePageMutation();

  const handleDelete = async (key) => {
    if (window.confirm("Are you sure you want to delete this page?")) {
      try {
        await deletePage(key).unwrap();
      } catch (err) {
        console.error("Failed to delete page:", err);
      }
    }
  };

  // Extract data from API response
  const pages = data?.getAllPages || [];
  const totalItems = data?.totalCount || 0;

  const columns = [
    {
      key: "key",
      title: "Key",
      dataIndex: "key",
      render: (value, record) => (
        <Link
          to={`/admin/pages/${record.key}`}
          className="font-medium hover:underline">
          {value}
        </Link>
      ),
    },
    {
      key: "title",
      title: "Title",
      dataIndex: "title",
    },
    {
      key: "actions",
      title: "Action",
      render: (page) => {
        return (
          <div className="flex gap-2">
            <Link
              to={`/admin/pages/${page.key}`}
              className="p-1 cursor-pointer hover:bg-primary-50 rounded "
              title="View">
              <Eye size={16} />
            </Link>
            <Link
              to={`/admin/pages/update/${page.key}`}
              className="p-1 cursor-pointer "
              title="Edit">
              <Edit size={16} />
            </Link>
            <button
              onClick={() => handleDelete(page.key)}
              className="p-1 cursor-pointer hover:bg-red-50 rounded text-red-500 hover:text-red-700"
              title="Delete">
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
          <h1 className="text-xl lg:text-2xl font-bold text-gray-800">Pages</h1>
          <p className="text-gray-600 mt-1 text-sm ">Manage website pages</p>
        </div>
        <Link
          to="/admin/pages/add"
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:shadow-lg transition-all">
          <Plus size={20} />
          Add Page
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error?.data?.message || error?.message || "Failed to fetch pages"}
        </div>
      )}

      <Table
        columns={columns}
        data={pages}
        totalItems={totalItems}
        pageSize={queryConfig.count}
        loading={isLoading}
        emptyMessage="No pages found"
        queryConfig={queryConfig}
        setQueryConfig={setQueryConfig}
      />
    </div>
  );
};

export default GetAllPages;