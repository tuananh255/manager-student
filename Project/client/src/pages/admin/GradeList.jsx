import { useState, useEffect } from "react";

export default function GradeTable() {
  const [grades, setGrades] = useState([]);

  // Mock data
  useEffect(() => {
    const mockGrades = [
      {
        id: 1,
        studentName: "Nguyễn Văn A",
        studentCode: "SV001",
        courseName: "Lập trình Web",
        classCode: "WEB101-01",
        midterm: 7.5,
        final: 8.0,
        other: 9.0,
        total: 8.2,
        letter: "B",
        gpa: 3.0,
        status: "passed",
      },
      {
        id: 2,
        studentName: "Trần Thị B",
        studentCode: "SV002",
        courseName: "Cơ sở dữ liệu",
        classCode: "DB101-01",
        midterm: 5.0,
        final: 6.5,
        other: 6.0,
        total: 6.0,
        letter: "C",
        gpa: 2.0,
        status: "passed",
      },
    ];
    setGrades(mockGrades);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Quản lý điểm</h2>
      <table className="w-full border border-gray-300 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">MSSV</th>
            <th className="p-2 border">Tên sinh viên</th>
            <th className="p-2 border">Môn học</th>
            <th className="p-2 border">Lớp</th>
            <th className="p-2 border">Giữa kỳ</th>
            <th className="p-2 border">Cuối kỳ</th>
            <th className="p-2 border">Khác</th>
            <th className="p-2 border">Tổng</th>
            <th className="p-2 border">Điểm chữ</th>
            <th className="p-2 border">GPA</th>
            <th className="p-2 border">Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {grades.length > 0 ? (
            grades.map((g) => (
              <tr key={g.id} className="text-center hover:bg-gray-50">
                <td className="p-2 border">{g.studentCode}</td>
                <td className="p-2 border">{g.studentName}</td>
                <td className="p-2 border">{g.courseName}</td>
                <td className="p-2 border">{g.classCode}</td>
                <td className="p-2 border">{g.midterm}</td>
                <td className="p-2 border">{g.final}</td>
                <td className="p-2 border">{g.other}</td>
                <td className="p-2 border font-bold">{g.total}</td>
                <td className="p-2 border">{g.letter}</td>
                <td className="p-2 border">{g.gpa}</td>
                <td
                  className={`p-2 border font-semibold ${
                    g.status === "passed" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {g.status === "passed" ? "Đạt" : "Không đạt"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="11" className="text-center p-4 text-gray-500">
                Chưa có dữ liệu điểm
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
