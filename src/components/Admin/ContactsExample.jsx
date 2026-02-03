import { Eye, Trash } from "lucide-react";
import { Link } from "react-router-dom";
import Table from "../Common/Table";

const ContactsExample = () => {
  // Example data
  const contacts = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      phone: "+1234567890",
      company: "Tech Corp",
      user: { fullName: "Admin User" },
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+0987654321",
      company: "Design Studio",
      user: null,
    },
    // Add more contacts...
  ];

  // Column configuration
  const columns = [
    {
      key: "name",
      title: "Contact Name",
      dataIndex: "name",
      render: (value, record) => (
        <Link
          to={`/admin/contact/${record.id}`}
          className="text-primary-600 hover:text-primary-700 font-medium">
          {value}
        </Link>
      ),
    },
    {
      key: "registered",
      title: "User",
      render: (contact) => contact.user?.fullName || "N/A",
    },
    {
      key: "email",
      title: "Email Address",
      dataIndex: "email",
    },
    {
      key: "phone",
      title: "Phone",
      dataIndex: "phone",
    },
    {
      key: "company",
      title: "Company Name",
      dataIndex: "company",
    },
    {
      key: "actions",
      title: "Action",
      render: (contact) => {
        return (
          <div className="flex gap-2">
            <Link
              to={`/admin/contact/${contact.id}`}
              className="p-1 cursor-pointer hover:bg-primary-50 rounded text-primary-500 hover:text-primary-700"
              title="View">
              <Eye size={16} />
            </Link>
            <button
              onClick={() => handleDelete(contact.id)}
              className="p-1 cursor-pointer hover:bg-red-50 rounded text-red-500 hover:text-red-700"
              title="Delete">
              <Trash size={16} />
            </button>
          </div>
        );
      },
    },
  ];

  const handleDelete = (id) => {
    console.log("Delete contact:", id);
    // Add your delete logic here
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Contacts</h1>
        <p className="text-gray-600 mt-1">Manage your contact list</p>
      </div>

      <Table
        columns={columns}
        data={contacts}
        pageSize={10}
        loading={false}
        emptyMessage="No contacts found"
      />
    </div>
  );
};

export default ContactsExample;
