import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Edit, Trash2, Search,MoreHorizontal  } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

export default function ClassSectionList() {
  const [classSections, setClassSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/classSections/${id}`, { status: newStatus });
        setClassSections(prev =>
          prev.map(cls => (cls._id === id ? res.data : cls))
        );

      toast.success("Cập nhật trạng thái thành công!");
    } catch (err) {
      console.error(err);
      toast.error("Cập nhật trạng thái thất bại!");
    }
  };

  // 🌐 Fetch tất cả lớp học phần từ server
  const fetchClassSections = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/classSections");
      setClassSections(res.data);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi tải danh sách lớp học phần");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClassSections();
  }, []);

  // ❌ Xóa lớp học phần
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xoá lớp học phần này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/classSections/${id}`);
      setClassSections(classSections.filter((cls) => cls._id !== id));
      toast.success("Xóa thành công !")
    } catch (err) {
      console.error(err);
      toast.error("Xóa thất bại !");
    }
  };

  // 🔍 Filter dữ liệu
  const filteredData = classSections?.filter((item) => {
    const matchesSearch =
      item.classCode.toLowerCase().includes(search.toLowerCase()) ||
      item.semester?.toLowerCase().includes(search.toLowerCase()) ||
      item.year?.includes(search);

    const matchesStatus =
      statusFilter === "all" ? true : item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📚 Danh sách lớp học phần</h1>
          <p className="text-gray-600 mt-1">Quản lý các lớp học phần theo môn học và giảng viên</p>
        </div>
        <Link
          to="/admin-dashboard/manager-sections/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Thêm lớp học phần
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm kiếm theo mã lớp, học kỳ, năm..."
            className="pl-10 pr-4 py-2 border rounded-lg w-full focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="open">Đang mở</option>
          <option value="closed">Đã đóng</option>
          <option value="cancelled">Đã huỷ</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-xl overflow-hidden">
        {loading ? (
          <p className="p-6 text-center text-gray-500">Đang tải...</p>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-4">Mã lớp</th>
                <th className="p-4">Môn học</th>
                <th className="p-4">Giảng viên</th>
                <th className="p-4">Học kỳ</th>
                <th className="p-4">Số SV</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((cls) => (
                  <tr key={cls._id} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-medium">{cls.classCode}</td>
                    <td className="p-4">{cls.courseId?.name || "—"}</td>
                    <td className="p-4">{cls.teacherId?.fullName || "—"}</td>
                    <td className="p-4">{cls.semesterId?.name} {cls.semesterId?.year}</td>
                    <td className="p-4">{cls.currentStudents}/{cls.maxStudents}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          cls.status === "open"
                            ? "bg-green-100 text-green-600"
                            : cls.status === "closed"
                            ? "bg-gray-200 text-gray-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {cls.status === "open" ? "Đang mở" : cls.status === "closed" ? "Đã đóng" : "Đã huỷ"}
                      </span>
                    </td>
                    <td className="p-4 flex flex-wrap justify-center gap-2">
                      {/* Edit */}
                      <Link
                        to={`/admin-dashboard/manager-sections/edit/${cls._id}`}
                        className="px-3 py-1.5 rounded-lg bg-blue-500 text-white hover:bg-blue-600 flex items-center gap-1 text-sm shadow-sm transition-all"
                      >
                        <Edit className="w-4 h-4" />
                        Sửa
                      </Link>

                      {/* Đóng */}
                      {cls.status !== "closed" && (
                        <button
                          onClick={() => handleUpdateStatus(cls._id, "closed")}
                          className="px-3 py-1.5 rounded-lg bg-gray-500 text-white hover:bg-gray-600 flex items-center gap-1 text-sm shadow-sm transition-all"
                        >
                          Đóng
                        </button>
                      )}

                      {/* Huỷ */}
                      {cls.status !== "cancelled" && (
                        <button
                          onClick={() => handleUpdateStatus(cls._id, "cancelled")}
                          className="px-3 py-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 flex items-center gap-1 text-sm shadow-sm transition-all"
                        >
                          Huỷ
                        </button>
                      )}

                      {/* Mở lại */}
                      {cls.status !== "open" && (
                        <button
                          onClick={() => handleUpdateStatus(cls._id, "open")}
                          className="px-3 py-1.5 rounded-lg bg-green-500 text-white hover:bg-green-600 flex items-center gap-1 text-sm shadow-sm transition-all"
                        >
                          Mở lại
                        </button>
                      )}

                      {/* Xóa */}
                      <button
                        onClick={() => handleDelete(cls._id)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700 flex items-center gap-1 text-sm shadow-sm transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-gray-500">
                    Không tìm thấy lớp học phần nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
