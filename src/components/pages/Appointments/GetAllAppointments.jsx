import { Select } from "antd";
import { Eye, Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useDeleteAppointmentMutation,
  useGetAllAppointmentsQuery,
  useUpdateAppointmentStatusMutation,
} from "../../../store/services/appointmentsService";
import Table from "../../Common/Table";

const GetAllAppointments = () => {
  const [queryConfig, setQueryConfig] = useState({
    page: 1,
    count: 10,
    search: "",
    sortBy: "created_at",
    sortOrder: "desc",
  });

  const { data, isLoading, error } = useGetAllAppointmentsQuery({
    page: queryConfig.page,
    count: queryConfig.count,
  });

  const [deleteAppointment] = useDeleteAppointmentMutation();
  const [updateStatus] = useUpdateAppointmentStatusMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      try {
        await deleteAppointment(id).unwrap();
      } catch (err) {
        console.error("Failed to delete appointment:", err);
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateStatus({ id, status: newStatus }).unwrap();
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const appointments = data?.getAllAppointments || [];
  const totalItems = data?.totalCount || 0;

  const columns = [
    {
      key: "patient_name",
      title: "Patient Name",
      dataIndex: "patient_name",
      render: (value, record) => (
        <Link to={`/admin/appointments/${record.id}`} className=" font-medium">
          {value}
        </Link>
      ),
    },
    {
      key: "phone",
      title: "Phone",
      dataIndex: "phone",
    },
    {
      key: "appointment_date",
      title: "Appointment Date",
      dataIndex: "appointment_date",
      render: (value) => {
        const date = new Date(value);
        return (
          <div className="text-sm">
            <div className="font-medium">
              {date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
            <div className="text-gray-500">
              {date.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
                timeZone: "UTC",
              })}
            </div>
          </div>
        );
      },
    },
    {
      key: "doctor",
      title: "Doctor",
      dataIndex: "doctor",
      render: (doctor) => doctor?.name || "N/A",
    },
    {
      key: "service",
      title: "Service",
      dataIndex: "service",
      render: (service) => service?.title || "N/A",
    },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      render: (status, record) => {
        const current = status || "pending";
        const styleMap = {
          confirmed: {
            backgroundColor: "#ECFDF5",
            color: "#065F46",
            border: "1px solid rgba(16,185,129,0.12)",
          },
          pending: {
            backgroundColor: "#FFF7ED",
            color: "#92400E",
            border: "1px solid rgba(249,115,22,0.08)",
          },
          cancelled: {
            backgroundColor: "#FEF2F2",
            color: "#991B1B",
            border: "1px solid rgba(220,38,38,0.08)",
          },
        };

        return (
          /* Added class for Tour */
          <div className="status-select-tour">
            <Select
              value={current}
              onChange={(value) => handleStatusChange(record.id, value)}
              bordered={false}
              size="small"
              style={{
                width: 130,
                borderRadius: 9999,
                padding: "6px 10px",
                fontSize: 12,
                fontWeight: 600,
                textAlign: "center",
                ...(styleMap[current] || styleMap.pending),
              }}
              options={[
                { value: "pending", label: "Pending" },
                { value: "confirmed", label: "Confirmed" },
                { value: "cancelled", label: "Cancelled" },
              ]}
            />
          </div>
        );
      },
    },
    {
      key: "actions",
      title: "Action",
      render: (appointment) => {
        return (
          <div className="flex gap-2">
            <Link
              to={`/admin/appointments/${appointment.id}`}
              className="p-1 cursor-pointer hover:bg-primary-50 rounded "
              title="View">
              <Eye size={16} />
            </Link>
            <button
              onClick={() => handleDelete(appointment.id)}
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
        {/* Added class for Tour */}
        <div className="appointments-header-tour">
          <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>
          <p className="text-gray-600 mt-1">Manage patient appointments</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error?.data?.message ||
            error?.message ||
            "Failed to fetch appointments"}
        </div>
      )}

      <Table
        columns={columns}
        data={appointments}
        totalItems={totalItems}
        pageSize={queryConfig.count}
        loading={isLoading}
        emptyMessage="No appointments found"
        queryConfig={queryConfig}
        setQueryConfig={setQueryConfig}
      />
    </div>
  );
};

export default GetAllAppointments;