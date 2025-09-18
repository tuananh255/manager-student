import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function StudentList() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students");
      setStudents(res.data.data); // vì API trả về { data, total, page }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xoá sinh viên này?")) {
      try {
        await axios.delete(`http://localhost:5000/api/students/${id}`);
        fetchStudents();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📋 Danh sách sinh viên</h1>
      <Link
        to="/admin-dashboard/manager-student/add"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        ➕ Thêm sinh viên
      </Link>

      <table className="w-full border-collapse border mt-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-3 py-2">Mã SV</th>
            <th className="border px-3 py-2">Họ tên</th>
            <th className="border px-3 py-2">Lớp</th>
            <th className="border px-3 py-2">Khoa</th>
            <th className="border px-3 py-2">Ngành</th>
            <th className="border px-3 py-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td className="border px-3 py-2">{s.studentCode}</td>
              <td className="border px-3 py-2">{s.fullName}</td>
              <td className="border px-3 py-2">{s.className}</td>
              <td className="border px-3 py-2">{s.facultyId?.name || ""}</td>
              <td className="border px-3 py-2">{s.majorId?.name || ""}</td>
              <td className="border px-3 py-2">
                <Link
                  to={`/admin-dashboard/manager-student/${s._id}`}
                  className="px-3 py-1 bg-yellow-500 text-white rounded mr-2"
                >
                  ✏️ Sửa
                </Link>
                <button
                  onClick={() => handleDelete(s._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  🗑 Xoá
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
