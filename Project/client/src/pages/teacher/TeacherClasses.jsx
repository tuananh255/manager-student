import React from "react";
import { Link } from "react-router-dom";

export default function TeacherClasses() {
  // Data giả lập
  const mockClasses = [
    {
      id: "1",
      className: "CTK44A",
      courseName: "Cơ sở dữ liệu",
      semester: "2025-1",
    },
    {
      id: "2",
      className: "CTK44B",
      courseName: "Toán cao cấp",
      semester: "2025-1",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-600">Danh sách lớp đang dạy</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockClasses.map((cls) => (
          <div key={cls.id} className="p-4 bg-white rounded-xl shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold">{cls.className}</h2>
            <p>Môn học: {cls.courseName}</p>
            <p>Học kỳ: {cls.semester}</p>
            <div className="flex justify-between">
              <Link
                to={`/teacher-dashboard/classes/${cls.id}`}
                className="btn btn-primary hover:underline mt-2 inline-block"
              >
                Xem chi tiết lớp
              </Link>
               <Link
                to={`/teacher-dashboard/classes/${cls.id}/grades`}
                className="btn btn-primary  hover:underline mt-2 inline-block"
              >
                Nhập điểm
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
