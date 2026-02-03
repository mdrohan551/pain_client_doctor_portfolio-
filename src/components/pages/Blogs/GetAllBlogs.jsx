import { Edit, Eye, Plus, Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useDeleteBlogMutation,
  useGetAllBlogsQuery,
} from "../../../store/services/blogsService";
import Table from "../../Common/Table";

const GetAllBlogs = () => {
  const [queryConfig, setQueryConfig] = useState({
    page: 1,
    count: 10,
    search: "",
    sortBy: "created_at",
    sortOrder: "desc",
  });

  const { data, isLoading, error } = useGetAllBlogsQuery({
    page: queryConfig.page,
    count: queryConfig.count,
  });

  const [deleteBlog] = useDeleteBlogMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await deleteBlog(id).unwrap();
      } catch (err) {
        console.error("Failed to delete blog:", err);
      }
    }
  };

  // Extract data from API response
  const blogs = data?.getAllBlogs || [];
  const totalItems = data?.totalCount || 0;

  const columns = [
    {
      key: "image",
      title: "Image",
      dataIndex: "image",
      render: (image, record) => (
        <img
          src={image || "/placeholder-blog.png"}
          alt={record.title}
          className="w-16 h-10 rounded object-cover"
        />
      ),
    },
    {
      key: "title",
      title: "Title",
      dataIndex: "title",
      render: (value, record) => (
        <Link to={`/admin/blogs/${record.id}`} className="font-medium hover:text-primary-600">
          {value}
        </Link>
      ),
    },
    {
      key: "slug",
      title: "Slug",
      dataIndex: "slug",
      render: (value) => (
        <span className="text-gray-500 text-sm font-mono">{value}</span>
      ),
    },
    {
      key: "content",
      title: "Content Preview",
      dataIndex: "content",
      render: (value) => {
        // Strip HTML tags for table preview
        const plainText = value ? value.replace(/<[^>]+>/g, '') : "";
        return (
          <span className="text-gray-600 truncate max-w-xs block" title={plainText}>
            {plainText.substring(0, 50) || "N/A"}
            {plainText.length > 50 ? "..." : ""}
          </span>
        );
      },
    },
    {
      key: "keywords",
      title: "Keywords",
      dataIndex: "keywords",
      render: (value) => (
        <span className="text-gray-600 text-sm">
          {Array.isArray(value) ? value.join(', ') : value || "N/A"}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Action",
      render: (blog) => {
        return (
          <div className="flex gap-2">
            <Link
              to={`/admin/blogs/${blog.id}`}
              className="p-1 cursor-pointer hover:bg-gray-100 rounded text-gray-600"
              title="View"
            >
              <Eye size={16} />
            </Link>
            <Link
              to={`/admin/blogs/update/${blog.id}`}
              className="p-1 cursor-pointer hover:bg-blue-50 rounded text-blue-500"
              title="Edit"
            >
              <Edit size={16} />
            </Link>
            <button
              onClick={() => handleDelete(blog.id)}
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
          <h1 className="text-2xl font-bold text-gray-800">Blogs</h1>
          <p className="text-gray-600 mt-1">Manage blog posts</p>
        </div>
        <Link
          to="/admin/blogs/add"
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg transition-all"
        >
          <Plus size={20} />
          Add Blog
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error?.data?.message || error?.message || "Failed to fetch blogs"}
        </div>
      )}

      <Table
        columns={columns}
        data={blogs}
        totalItems={totalItems}
        pageSize={queryConfig.count}
        loading={isLoading}
        emptyMessage="No blogs found"
        queryConfig={queryConfig}
        setQueryConfig={setQueryConfig}
      />
    </div>
  );
};

export default GetAllBlogs;