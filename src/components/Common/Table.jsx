import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionLoader } from "./Loader";

const Table = ({
  columns = [],
  data = [],
  totalItems = 0,
  pageSize = 10,
  loading = false,
  emptyMessage = "No data available",
  queryConfig,
  setQueryConfig,
}) => {
  // Calculate pagination using totalItems from API or fallback to data length
  const totalCount = totalItems || data.length;
  const totalPages = Math.ceil(totalCount / pageSize);
  const currentPage = queryConfig?.page || 1;

  // For client-side pagination (when totalItems not provided)
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = totalItems > 0 ? data : data.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page) => {
    if (setQueryConfig && queryConfig) {
      setQueryConfig({ ...queryConfig, page });
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  // Render cell content based on column configuration
  const renderCell = (column, record) => {
    if (column.render) {
      // If render function exists, use it
      if (column.dataIndex) {
        const value = record[column.dataIndex];
        return column.render(value, record);
      }
      return column.render(record);
    }

    // Otherwise, use dataIndex to get value
    if (column.dataIndex) {
      const value = record[column.dataIndex];
      // Strip HTML if it's a string to prevent messy preview
      if (typeof value === 'string') {
        return value.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ') || "-";
      }
      return value || "-";
    }

    return "-";
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <SectionLoader text="Loading..." />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl md:border border-gray-100 overflow-hidden">
      {/* Mobile Card View */}
      <div className="md:hidden bg-gray-50/50 p-4">
        {currentData.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="text-gray-400 text-sm font-medium">
              {emptyMessage}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {currentData.map((record, index) => (
              <div
                key={record.id || index}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:border-primary-200 transition-all"
              >
                {columns.map((column) => {
                  // Display action buttons at the bottom
                  if (column.key === "actions" || column.key === "action") {
                    return (
                      <div
                        key={column.key}
                        className="flex justify-end pt-4 mt-2 border-t border-gray-100"
                      >
                        {renderCell(column, record)}
                      </div>
                    );
                  }
                  
                  return (
                    <div
                      key={column.key}
                      className="flex flex-col gap-1 py-2.5 border-b border-gray-50 last:border-0"
                    >
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        {column.title}
                      </span>
                      <div className="text-sm text-gray-900 font-medium break-words overflow-hidden">
                        {renderCell(column, record)}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tablet/Desktop Table View */}
      <div className="hidden md:block overflow-auto">
        <table className="min-w-full w-full table-auto">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-200">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-left text-[10px] font-black text-gray-700 uppercase tracking-[0.1em]"
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-16 text-center text-gray-400 text-sm font-medium"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              currentData.map((record, index) => (
                <tr
                  key={record.id || index}
                  className="hover:bg-primary-50/30 transition-colors group"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-6 py-4 text-sm text-gray-900 font-medium"
                    >
                      {renderCell(column, record)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-4 md:px-6 py-4 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100/30 gap-4">
          <div className="text-xs md:text-sm text-gray-600 font-medium order-2 md:order-1">
            Showing{" "}
            <span className="font-black text-gray-900">
              {startIndex + 1}-{Math.min(endIndex, totalCount)}
            </span>{" "}
            of <span className="font-black text-gray-900">{totalCount}</span>{" "}
            results
          </div>

          <div className="flex items-center gap-2 order-1 md:order-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-xl border border-gray-200 bg-white hover:bg-primary-50 hover:border-primary-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
            >
              <ChevronLeft size={16} className="text-gray-700" />
            </button>

            <div className="flex gap-1">
              {getPageNumbers().map((page, index) =>
                page === "..." ? (
                  <span key={`ellipsis-${index}`} className="px-2 py-2 text-xs font-bold text-gray-400">...</span>
                ) : (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 md:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      currentPage === page
                        ? "bg-primary-600 text-white shadow-md shadow-primary-600/20"
                        : "bg-white border border-gray-200 hover:bg-primary-50 text-gray-700"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-xl border border-gray-200 bg-white hover:bg-primary-50 hover:border-primary-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
            >
              <ChevronRight size={16} className="text-gray-700" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Table;