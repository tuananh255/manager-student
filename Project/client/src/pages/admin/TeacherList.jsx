import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import AssignTeaching from "./AssignTeaching";

export default function TeacherList() {
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null); // để mở popup phân công

  useEffect(() => {
    // mock data
    setTeachers([
      { id: 1, teacherCode: "GV001", fullName: "Nguyễn Văn A", email: "a@uni.edu", degree: "Thạc sĩ", faculty: "CNTT" },
      { id: 2, teacherCode: "GV002", fullName: "Trần Thị B", email: "b@uni.edu", degree: "Tiến sĩ", faculty: "Kinh tế" }
    ]);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Danh sách giảng viên</h2>
      <Link to="/admin-dashboard/manager-teacher/add" className="bg-blue-600 text-white px-4 py-2 rounded mb-4 inline-block">
        + Thêm giảng viên
      </Link>

      <table className="w-full border border-gray-300 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Mã GV</th>
            <th className="p-2 border">Tên giảng viên</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Học vị</th>
            <th className="p-2 border">Khoa</th>
            <th className="p-2 border">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.id} className="text-center hover:bg-gray-50">
              <td className="p-2 border">{t.teacherCode}</td>
              <td className="p-2 border">{t.fullName}</td>
              <td className="p-2 border">{t.email}</td>
              <td className="p-2 border">{t.degree}</td>
              <td className="p-2 border">{t.faculty}</td>
              <td className="p-2 border flex justify-center gap-2">
                <Link
                  to={`/admin-dashboard/manager-teacher/update/${t.id}`}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Sửa
                </Link>
                <button
                  onClick={() => setSelectedTeacher(t)}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Phân công
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Hiển thị popup khi chọn giảng viên */}
      {selectedTeacher && (
        <AssignTeaching
          teacher={selectedTeacher}
          onClose={() => setSelectedTeacher(null)}
        />
      )}
    </div>
  );
}
