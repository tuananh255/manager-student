import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TeacherGradeInput() {
  const { classId } = useParams();
  const navigate = useNavigate();

  // Mock lớp học với sinh viên
  const mockClass = {
    id: "1",
    className: "CTK44A",
    courseName: "Cơ sở dữ liệu",
    semester: "2025-1",
    students: [
      { id: "SV001", fullName: "Nguyễn Thị B" },
      { id: "SV002", fullName: "Trần Văn C" },
      { id: "SV003", fullName: "Lê Thị D" },
    ],
  };

  const cls = mockClass.id === classId ? mockClass : null;

  const [grades, setGrades] = useState(
    cls
      ? cls.students.map((s) => ({
          studentId: s.id,
          fullName: s.fullName,
          midterm: "",
          final: "",
          other: "",
          total: "",
        }))
      : []
  );

  if (!cls) return <p>Lớp học không tồn tại</p>;

  const handleChange = (studentId, field, value) => {
    setGrades((prev) =>
      prev.map((g) =>
        g.studentId === studentId ? { ...g, [field]: value } : g
      )
    );
  };

  const handleSubmit = () => {
    // Tính điểm tổng
    const updatedGrades = grades.map((g) => {
      const mid = parseFloat(g.midterm) || 0;
      const fin = parseFloat(g.final) || 0;
      const oth = parseFloat(g.other) || 0;
      return { ...g, total: (mid + fin + oth).toFixed(2) };
    });

    setGrades(updatedGrades);
    alert("Điểm đã được cập nhật (chỉ mock UI)");
    console.log(updatedGrades);
  };

  return (
    <div className="p-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="btn btn-primary flex items-center gap-2  mb-5 hover:underline"
      >
         Quay lại chi tiết lớp
      </button>

      <h1 className="text-2xl font-bold text-blue-600">
        Nhập điểm lớp {cls.className} - {cls.courseName}
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Mã SV</th>
              <th className="border px-4 py-2">Họ và tên</th>
              <th className="border px-4 py-2">Điểm giữa kỳ</th>
              <th className="border px-4 py-2">Điểm cuối kỳ</th>
              <th className="border px-4 py-2">Điểm khác</th>
              <th className="border px-4 py-2">Tổng</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => (
              <tr key={g.studentId} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{g.studentId}</td>
                <td className="border px-4 py-2">{g.fullName}</td>
                <td className="border px-4 py-2">
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={g.midterm}
                    onChange={(e) =>
                      handleChange(g.studentId, "midterm", e.target.value)
                    }
                    className="w-16 border rounded px-2 py-1"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={g.final}
                    onChange={(e) =>
                      handleChange(g.studentId, "final", e.target.value)
                    }
                    className="w-16 border rounded px-2 py-1"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={g.other}
                    onChange={(e) =>
                      handleChange(g.studentId, "other", e.target.value)
                    }
                    className="w-16 border rounded px-2 py-1"
                  />
                </td>
                <td className="border px-4 py-2">{g.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Button className="mt-4" onClick={handleSubmit}>
        Lưu điểm
      </Button>
    </div>
  );
}
