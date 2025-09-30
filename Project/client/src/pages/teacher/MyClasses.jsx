import React, { useState, useEffect } from "react";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function MyClasses() {
  const [classes, setClasses] = useState([]);
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  // Giả sử teacherId được lưu trong localStorage sau khi login
  const teacherId = localStorage.getItem("teacherId");

  useEffect(() => {
    if (!teacherId) return;
    const fetchClasses = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/classSections?teacherId=${teacherId}`);
        setClasses(res.data);
      } catch (err) {
        console.error("Lỗi load lớp học phần:", err);
      }
    };
    fetchClasses();
  }, [teacherId]);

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
            {classes.length > 0 ? classes.map((cls) => (
              <tr key={cls._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{cls.classCode}</td>
                <td className="px-6 py-4">{cls.courseId?.name}</td>
                <td className="px-6 py-4">{cls.semesterId?.name} {cls.year}</td>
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
                  <Link
                    to={`/teacher-dashboard/classes-detail/${cls._id}`}
                    className="flex items-center gap-1 px-2 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600"
                  >
                    <Eye className="w-4 h-4" /> Xem
                  </Link>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  Không có lớp nào được phân công
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
