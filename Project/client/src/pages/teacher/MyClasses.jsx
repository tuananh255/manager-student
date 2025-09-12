import React, { useState, useEffect } from "react";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

export default function MyClasses() {
  const [classes, setClasses] = useState([]);

  // Giả lập dữ liệu lớp
  useEffect(() => {
    const demoClasses = [
      {
        id: 1,
        classCode: "WEB101",
        courseName: "Lập trình Web 1",
        semester: "Học kỳ 1",
        year: "2025",
        maxStudents: 60,
        currentStudents: 55,
        schedule: [
          { dayOfWeek: 1, session: "morning", period: "Tiết 1-3", room: "A101" },
          { dayOfWeek: 3, session: "afternoon", period: "Tiết 4-6", room: "A102" },
        ],
      },
      {
        id: 2,
        classCode: "DB201",
        courseName: "Cơ sở dữ liệu",
        semester: "Học kỳ 1",
        year: "2025",
        maxStudents: 50,
        currentStudents: 48,
        schedule: [
          { dayOfWeek: 2, session: "morning", period: "Tiết 1-3", room: "B201" },
          { dayOfWeek: 4, session: "afternoon", period: "Tiết 4-6", room: "B202" },
        ],
      },
    ];
    setClasses(demoClasses);
  }, []);

  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        Danh sách lớp đang dạy
      </h1>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium">Mã lớp</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Tên môn học</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Học kỳ</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Số sinh viên</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Thời khóa biểu</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Chi tiết</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {classes.map((cls) => (
              <tr key={cls.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{cls.classCode}</td>
                <td className="px-6 py-4">{cls.courseName}</td>
                <td className="px-6 py-4">{cls.semester} {cls.year}</td>
                <td className="px-6 py-4">{cls.currentStudents}/{cls.maxStudents}</td>
                <td className="px-6 py-4">
                  <ul className="list-disc ml-5">
                    {cls.schedule.map((s, idx) => (
                      <li key={idx}>
                        {days[s.dayOfWeek - 1]} - {s.session} - {s.period} - {s.room}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-6 py-4">
                  <button className="flex items-center gap-1 px-2 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600">
                    <Link to='/teacher-dashboard/classes-detail/:id' className="flex items-center gap-1 px-2">
                        <Eye className="w-4 h-4" /> Xem
                    </Link>
                  </button>
                </td>
              </tr>
            ))}
            {classes.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  Không có lớp nào
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
