import { Eye, Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useDeleteContactMutation,
  useGetAllContactsQuery,
} from "../../../store/services/contactsService";
import Table from "../../Common/Table";

const GetAllContacts = () => {
  const [queryConfig, setQueryConfig] = useState({
    page: 1,
    count: 10,
  });

  const { data, isLoading, error } = useGetAllContactsQuery({
    page: queryConfig.page,
    count: queryConfig.count,
  });
  const [deleteContact] = useDeleteContactMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await deleteContact(id).unwrap();
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("Failed to delete contact:", err);
      }
    }
  };

  const contacts = data?.getAllContacts || [];
  const totalItems = data?.totalCount || 0;

  const columns = [
    {
      key: "name",
      title: "Name",
      dataIndex: "name",
      render: (value) => <span className="font-medium">{value}</span>,
    },
    {
      key: "email",
      title: "Email",
      dataIndex: "email",
    },
    {
      key: "subject",
      title: "subject",
      dataIndex: "subject",
    },
    {
      key: "message",
      title: "Message",
      dataIndex: "message",
      render: (value) => (
        <span className="line-clamp-2 max-w-xs text-gray-700">{value}</span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: (record) => (
        <div className="flex gap-2">
          <Link
            to={`/admin/contacts/${record.id}`}
            className="p-1 cursor-pointer hover:bg-primary-50 rounded "
            title="View">
            <Eye size={16} />
          </Link>
          <button
            onClick={() => handleDelete(record.id)}
            className="p-1 cursor-pointer hover:bg-red-50 rounded text-red-500 hover:text-red-700"
            title="Delete">
            <Trash size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Contacts</h1>
          <p className="text-gray-600 mt-1">All contact form submissions</p>
        </div>
      </div>
      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error?.data?.message || error?.message || "Failed to fetch contacts"}
        </div>
      )}
      <Table
        columns={columns}
        data={contacts}
        totalItems={totalItems}
        pageSize={queryConfig.count}
        loading={isLoading}
        emptyMessage="No contacts found"
        queryConfig={queryConfig}
        setQueryConfig={setQueryConfig}
      />
    </div>
  );
};

export default GetAllContacts;
