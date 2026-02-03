import { Edit, Eye, Plus, Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useDeleteDoctorMutation,
  useGetAllDoctorsQuery,
} from "../../../store/services/doctorsService";
import Table from "../../Common/Table";
const GetAllDoctors = () => {
  const [queryConfig, setQueryConfig] = useState({
    page: 1,
    count: 10,
    search: "",
    sortBy: "created_at",
    sortOrder: "desc",
  });

  const { data, isLoading, error } = useGetAllDoctorsQuery({
    page: queryConfig.page,
    count: queryConfig.count,
  });

  const [deleteDoctor] = useDeleteDoctorMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await deleteDoctor(id).unwrap();
      } catch (err) {
        console.error("Failed to delete doctor:", err);
      }
    }
  };

  // Extract data from API response
  const doctors = data?.getAllDoctors || [];
  const totalItems = data?.totalCount || 0;

  const columns = [
    {
      key: "image",
      title: "Photo",
      dataIndex: "image",
      render: (image, record) => (
        <img
          src={image || "/placeholder-doctor.png"}
          alt={record.name}
          className="w-10 h-10 rounded-full object-cover"
        />
      ),
    },
    {
      key: "name",
      title: "Doctor Name",
      dataIndex: "name",
      render: (value, record) => (
        <Link
          to={`/admin/doctors/${record.id}`}
          className="font-medium hover:underline">
          {value}
        </Link>
      ),
    },
    {
      key: "specialization",
      title: "Specialization",
      dataIndex: "specialization",
    },
    {
      key: "department",
      title: "Department",
      dataIndex: "department",
      render: (value) => value || "N/A",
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
      render: (doctor) => {
        return (
          <div className="flex gap-2">
            <Link
              to={`/admin/doctors/${doctor.id}`}
              className="p-1 cursor-pointer hover:bg-primary-50 rounded "
              title="View">
              <Eye size={16} />
            </Link>
            <Link
              to={`/admin/doctors/update/${doctor.id}`}
              className="p-1 cursor-pointer "
              title="Edit">
              <Edit size={16} />
            </Link>
            <button
              onClick={() => handleDelete(doctor.id)}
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
          <h1 className="text-xl lg:text-2xl font-bold text-gray-800">Doctors</h1>
          <p className="text-gray-600 mt-1 text-sm lg:text-md" >Manage hospital doctors</p>
        </div>
        <Link
          to="/admin/doctors/add"
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:shadow-lg transition-all text-sm lg:text-md">
          <Plus size={20} />
          Add Doctor
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error?.data?.message || error?.message || "Failed to fetch doctors"}
        </div>
      )}

      <Table
        columns={columns}
        data={doctors}
        totalItems={totalItems}
        pageSize={queryConfig.count}
        loading={isLoading}
        emptyMessage="No doctors found"
        queryConfig={queryConfig}
        setQueryConfig={setQueryConfig}
      />
    </div>
  );
};

export default GetAllDoctors;
