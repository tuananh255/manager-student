import { Users, GraduationCap, BookOpen, BarChart3, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const stats = [
    { label: "Tổng số sinh viên", value: "1,250", icon: GraduationCap, color: "from-blue-500 to-indigo-500" },
    { label: "Tổng số giảng viên", value: "85", icon: Users, color: "from-green-500 to-emerald-500" },
    { label: "Số môn học", value: "120", icon: BookOpen, color: "from-purple-500 to-pink-500" },
  ];

  const quickActions = [
    {
      title: "Quản lý sinh viên",
      description: "Xem, thêm và cập nhật thông tin sinh viên",
      path: "/admin-dashboard/manager-student",
      icon: GraduationCap,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Quản lý giảng viên",
      description: "Danh sách giảng viên và phân công giảng dạy",
      path: "/admin-dashboard/manager-teacher",
      icon: Users,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Quản lý môn học",
      description: "Quản lý thông tin các môn học",
      path: "/admin-dashboard/course",
      icon: BookOpen,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Thống kê & Báo cáo",
      description: "Xem biểu đồ thống kê, xuất báo cáo",
      path: "/admin-dashboard/manager-reports",
      icon: BarChart3,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800">🎓 Trang quản trị</h1>
        <p className="text-gray-600 mt-2">
          Quản lý sinh viên, giảng viên và môn học trong hệ thống
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <div
              className={`bg-gradient-to-r ${item.color} text-white w-16 h-16 flex items-center justify-center rounded-2xl shadow`}
            >
              <item.icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">{item.label}</p>
              <h3 className="text-2xl font-bold">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">📌 Chức năng nhanh</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, idx) => (
          <Link
            key={idx}
            to={action.path}
            className="bg-white border rounded-2xl shadow-sm p-6 flex flex-col hover:shadow-xl hover:-translate-y-1 transition transform"
          >
            <div
              className={`${action.color} w-14 h-14 flex items-center justify-center rounded-full mb-4 shadow-sm`}
            >
              <action.icon className="w-7 h-7" />
            </div>
            <h3 className="text-gray-800 font-semibold text-lg mb-1">{action.title}</h3>
            <p className="text-gray-500 text-sm flex-1">{action.description}</p>
            <div className="flex items-center text-indigo-600 font-medium mt-3 group-hover:underline">
              Đi tới <ArrowRight className="ml-1 w-4 h-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
