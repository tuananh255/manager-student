import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { User, BookOpen, Calendar } from "lucide-react"; // Icons

export default function TeacherClasses() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const teacher = JSON.parse(sessionStorage.getItem("user"));
  const teacherId = teacher?.teacherProfile?._id;

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/classsections/for-teacher?teacherId=${teacherId}`
        );
        setClasses(res.data);
      } catch (err) {
        console.error("❌ Lỗi fetch classes:", err);
      } finally {
        setLoading(false);
      }
    };
    if (teacherId) fetchClasses();
  }, [teacherId]);

  if (loading) return <p className="text-center mt-6">Đang tải...</p>;
  if (!classes.length) return <p className="text-center mt-6">Chưa có lớp nào.</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-600 text-center">Danh sách lớp đang giảng dạy</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div
            key={cls._id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-gray-800">{cls.classCode}</h2>
              <p className="text-gray-600 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-500" /> {cls.courseId?.name || "Chưa có môn học"}
              </p>
              <p className="text-gray-600 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-green-500" /> Học kỳ: {cls.semesterId?.name || "?"}
              </p>
              {cls.teacherId && (
                <p className="text-gray-600 flex items-center gap-2">
                  <User className="w-4 h-4 text-purple-500" /> Giảng viên: {cls.teacherId?.fullName}
                </p>
              )}
              <p className="text-gray-600">
                Số sinh viên: {cls.currentStudents || 0}/{cls.maxStudents}
              </p>
            </div>
            <div className="mt-4 flex gap-3">
              <Link
                to={`/teacher-dashboard/classes/${cls._id}`}
                className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Xem chi tiết
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
