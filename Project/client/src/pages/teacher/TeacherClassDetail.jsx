import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

export default function TeacherClassDetail() {
  const { classId } = useParams();
  const navigate = useNavigate();

  // Data giả lập
  const mockClasses = [
    {
      id: "1",
      className: "CTK44A",
      courseName: "Cơ sở dữ liệu",
      semester: "2025-1",
      teacherName: "Nguyễn Văn A",
      students: [
        { id: "SV001", fullName: "Nguyễn Thị B" },
        { id: "SV002", fullName: "Trần Văn C" },
        { id: "SV003", fullName: "Lê Thị D" },
      ],
    },
    {
      id: "2",
      className: "CTK44B",
      courseName: "Toán cao cấp",
      semester: "2025-1",
      teacherName: "Nguyễn Văn A",
      students: [
        { id: "SV004", fullName: "Phạm Văn E" },
        { id: "SV005", fullName: "Hoàng Thị F" },
      ],
    },
  ];

  // Tìm lớp
  const cls = mockClasses.find((c) => String(c.id) === String(classId));
  

  if (!cls) return <p>Lớp học không tồn tại</p>;

  return (
    <div className="p-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-blue-600 hover:underline"
      >
        <ChevronLeft className="w-4 h-4" /> Quay lại danh sách lớp
      </button>

      {/* Thông tin lớp */}
      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        <h1 className="text-3xl font-bold text-blue-600">{cls.className}</h1>
        <p><span className="font-medium">Môn học:</span> {cls.courseName}</p>
        <p><span className="font-medium">Học kỳ:</span> {cls.semester}</p>
        <p><span className="font-medium">Giảng viên:</span> {cls.teacherName}</p>
        <p><span className="font-medium">Số sinh viên:</span> {cls.students.length}</p>
        <Link
          to={`/teacher-dashboard/classes/${cls.id}/students`}
          className="text-blue-600 hover:underline font-medium"
        >
          Quản lý sinh viên lớp {cls.className}
        </Link>
      </div>

      {/* Danh sách sinh viên */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Danh sách sinh viên</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-left">Mã SV</th>
              <th className="border px-4 py-2 text-left">Họ và tên</th>
            </tr>
          </thead>
          <tbody>
            {cls.students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{student.id}</td>
                <td className="border px-4 py-2">{student.fullName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
