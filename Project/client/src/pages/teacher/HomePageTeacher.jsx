import React from "react";
import { Link } from "react-router-dom";
import { Book, Users, Calendar, CheckSquare } from "lucide-react";

// Dữ liệu giả lập
const mockTeacher = {
  name: "Nguyễn Văn A",
  email: "nguyenvana@example.com",
  avatar: "", // có thể để link avatar hoặc để trống
  classes: [
    { id: "1", className: "CTK44A", courseName: "Cơ sở dữ liệu", students: 30 },
    { id: "2", className: "CTK44B", courseName: "Toán cao cấp", students: 25 },
  ],
};

export default function HomePageTeacher() {
  const totalStudents = mockTeacher.classes.reduce(
    (sum, cls) => sum + cls.students,
    0
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-blue-600">
          Chào {mockTeacher.name}
        </h1>
      </div>

      {/* Thống kê nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
          <Book className="w-8 h-8 text-blue-600" />
          <div>
            <p className="text-gray-500 text-sm">Lớp đang dạy</p>
            <p className="text-xl font-bold">{mockTeacher.classes.length}</p>
          </div>
        </div>
        <div className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
          <Users className="w-8 h-8 text-green-600" />
          <div>
            <p className="text-gray-500 text-sm">Tổng sinh viên</p>
            <p className="text-xl font-bold">{totalStudents}</p>
          </div>
        </div>
        <div className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
          <Calendar className="w-8 h-8 text-purple-600" />
          <div>
            <p className="text-gray-500 text-sm">Học kỳ hiện tại</p>
            <p className="text-xl font-bold">2025-1</p>
          </div>
        </div>
      </div>

      {/* Danh sách lớp */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Các lớp đang dạy</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockTeacher.classes.map((cls) => (
            <div
              key={cls.id}
              className="border rounded-xl p-4 flex justify-between items-center hover:shadow-md transition"
            >
              <div>
                <p className="font-medium text-gray-700">{cls.className}</p>
                <p className="text-sm text-gray-500">{cls.courseName}</p>
                <p className="text-sm text-gray-500">{cls.students} sinh viên</p>
              </div>
              <Link
                to={`/teacher-dashboard/classes/${cls.id}`}
                className="text-blue-600 hover:underline font-medium"
              >
                Chi tiết
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Nút nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/teacher-dashboard/courses"
          className="bg-blue-600 text-white p-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition"
        >
          <Book className="w-5 h-5" /> Quản lý môn học
        </Link>
        <Link
          to="/teacher-dashboard/schedule"
          className="bg-purple-600 text-white p-4 rounded-xl flex items-center justify-center gap-2 hover:bg-purple-700 transition"
        >
          <Calendar className="w-5 h-5" /> Thời khóa biểu
        </Link>
        <Link
          to="/teacher-dashboard/profile"
          className="bg-green-600 text-white p-4 rounded-xl flex items-center justify-center gap-2 hover:bg-green-700 transition"
        >
          <CheckSquare className="w-5 h-5" /> Hồ sơ
        </Link>
      </div>
    </div>
  );
}
