// trang hiển thị tất cả môn học đang dạy
import React from "react";
import { Link } from "react-router-dom";

// Dữ liệu giả lập
const mockCourses = [
  {
    id: "1",
    code: "CS101",
    name: "Cơ sở dữ liệu",
    credit: 3,
    faculty: "Công nghệ thông tin",
    semester: "2025-1",
    classes: [
      { id: "1", className: "CTK44A" },
      { id: "2", className: "CTK44B" },
    ],
  },
  {
    id: "2",
    code: "MATH201",
    name: "Toán cao cấp",
    credit: 3,
    faculty: "Công nghệ thông tin",
    semester: "2025-1",
    classes: [{ id: "3", className: "CTK44C" }],
  },
];

export default function TeacherCourses() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-600">Môn học đang dạy</h1>

      <div className="bg-white shadow rounded-xl p-4">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-left">Mã môn</th>
              <th className="border px-4 py-2 text-left">Tên môn</th>
              <th className="border px-4 py-2 text-left">Số tín chỉ</th>
              <th className="border px-4 py-2 text-left">Khoa</th>
              <th className="border px-4 py-2 text-left">Học kỳ</th>
              <th className="border px-4 py-2 text-left">Các lớp</th>
            </tr>
          </thead>
          <tbody>
            {mockCourses.map((course) => (
              <tr key={course.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{course.code}</td>
                <td className="border px-4 py-2">{course.name}</td>
                <td className="border px-4 py-2">{course.credit}</td>
                <td className="border px-4 py-2">{course.faculty}</td>
                <td className="border px-4 py-2">{course.semester}</td>
                <td className="border px-4 py-2">
                  {course.classes.map((cls) => (
                    <Link
                      key={cls.id}
                      to={`/teacher-dashboard/classes/${cls.id}`}
                      className="text-blue-600 hover:underline mr-2"
                    >
                      {cls.className}
                    </Link>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
