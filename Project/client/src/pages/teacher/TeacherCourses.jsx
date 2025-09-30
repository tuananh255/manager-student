import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TeacherCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = sessionStorage.getItem("user");
    if (!userStr) {
      setLoading(false);
      return;
    }

    const user = JSON.parse(userStr);
    const teacherId = user.id; // ID giáo viên từ sessionStorage

    const fetchCourses = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/courses?teacherId=${teacherId}`);
        setCourses(res.data);
      } catch (err) {
        console.error("Lỗi load courses:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <p>Đang tải môn học...</p>;
  if (courses.length === 0) return <p>Chưa được phân công môn học nào.</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-600">Các môn đang đảm nhận</h1>
      <div className="bg-white shadow rounded-xl p-4">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-left">Mã môn</th>
              <th className="border px-4 py-2 text-left">Tên môn</th>
              <th className="border px-4 py-2 text-left">Số tín chỉ</th>
              <th className="border px-4 py-2 text-left">Ngành</th>
              <th className="border px-4 py-2 text-left">Khoa</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{course.code}</td>
                <td className="border px-4 py-2">{course.name}</td>
                <td className="border px-4 py-2">{course.credit}</td>
                <td className="border px-4 py-2">{course.majorId?.name}</td>
                <td className="border px-4 py-2">{course.majorId?.facultyId?.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
