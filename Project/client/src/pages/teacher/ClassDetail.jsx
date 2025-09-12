import React, { useState, useEffect } from "react";
import { Edit, Users, Calendar, Eye } from "lucide-react";
import { useParams } from "react-router-dom";

export default function ClassDetail() {
  const { classId } = useParams();
  const [cls, setCls] = useState(null);

  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  useEffect(() => {
    // Giả lập dữ liệu
    const demoClass = {
      id: classId,
      classCode: "WEB101",
      courseName: "Lập trình Web 1",
      semester: "Học kỳ 1",
      year: "2025",
      teacherName: "Nguyễn Văn A",
      maxStudents: 60,
      currentStudents: 55,
      schedule: [
        { dayOfWeek: 1, session: "morning", period: "Tiết 1-3", room: "A101" },
        { dayOfWeek: 3, session: "afternoon", period: "Tiết 4-6", room: "A102" },
      ],
      students: [
        { id: 1, name: "Nguyễn Thị B" },
        { id: 2, name: "Trần Văn C" },
        { id: 3, name: "Lê Văn D" },
      ],
    };
    setCls(demoClass);
  }, [classId]);

  if (!cls) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">Chi tiết lớp học</h1>

      {/* Thông tin lớp */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <p><span className="font-medium">Mã lớp:</span> {cls.classCode}</p>
            <p><span className="font-medium">Tên môn học:</span> {cls.courseName}</p>
            <p><span className="font-medium">Học kỳ:</span> {cls.semester} {cls.year}</p>
            <p><span className="font-medium">Giảng viên:</span> {cls.teacherName}</p>
            <p><span className="font-medium">Số sinh viên:</span> {cls.currentStudents}/{cls.maxStudents}</p>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500 text-white rounded hover:bg-indigo-600">
            <Edit className="w-4 h-4" /> Chỉnh sửa
          </button>
        </div>
      </div>

      {/* Lịch học */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5"/> Thời khóa biểu
        </h2>
        {cls.schedule.length > 0 ? (
          <ul className="list-disc ml-5 space-y-1">
            {cls.schedule.map((s, idx) => (
              <li key={idx}>
                {days[s.dayOfWeek - 1]} - {s.session} - {s.period} - {s.room}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">Chưa có lịch học</p>
        )}
      </div>

      {/* Danh sách sinh viên */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Users className="w-5 h-5"/> Danh sách sinh viên
        </h2>
        {cls.students.length > 0 ? (
          <ul className="space-y-2">
            {cls.students.map((stu) => (
              <li key={stu.id} className="flex justify-between items-center p-2 border rounded hover:bg-gray-50">
                <span>{stu.name}</span>
                <button className="flex items-center gap-1 px-2 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600">
                  <Eye className="w-4 h-4"/> Xem điểm
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">Chưa có sinh viên</p>
        )}
      </div>
    </div>
  );
}
