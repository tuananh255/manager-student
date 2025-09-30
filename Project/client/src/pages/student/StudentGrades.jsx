import React, { useEffect, useState } from "react";

export default function StudentGrades() {
  const [loading, setLoading] = useState(true);
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (!user) return;

        // Lấy tất cả grade của sinh viên
        const res = await fetch(`http://localhost:5000/api/grades/student/${user.id}`);
        const data = await res.json();

        if (Array.isArray(data)) {
          const classesWithGrades = data.map(g => ({
            _id: g.classId?._id,
            classCode: g.classId?.classCode,
            courseName: g.courseId?.name || "-",
            scores: g.scores || { attendance: "-", oral: "-", midterm: "-", final: "-", other: "-", total: "-" },
            letter: g.letter || "-",
            status: g.status || "-",
          }));
          setClasses(classesWithGrades);
        } else {
          setClasses([]);
        }
      } catch (err) {
        console.error("❌ Lỗi fetch grades:", err);
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGrades();
  }, []);

  if (loading) return <p className="text-center mt-6">Đang tải dữ liệu...</p>;
  if (classes.length === 0) return <p className="text-center mt-6">Chưa có môn học nào</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Điểm các môn đang học</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-200">
        <table className="w-full text-gray-700 border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Mã lớp</th>
              <th className="border px-4 py-2">Tên môn</th>
              <th className="border px-4 py-2">Chuyên cần</th>
              <th className="border px-4 py-2">Miệng</th>
              <th className="border px-4 py-2">Giữa kỳ</th>
              <th className="border px-4 py-2">Cuối kỳ</th>
              <th className="border px-4 py-2">Khác</th>
              <th className="border px-4 py-2">Tổng</th>
              <th className="border px-4 py-2">Letter</th>
              <th className="border px-4 py-2">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls._id} className="hover:bg-gray-50 transition">
                <td className="border px-4 py-2">{cls.classCode}</td>
                <td className="border px-4 py-2 font-medium">{cls.courseName}</td>
                <td className="border px-4 py-2 text-center">{cls.scores.attendance ?? "-"}</td>
                <td className="border px-4 py-2 text-center">{cls.scores.oral ?? "-"}</td>
                <td className="border px-4 py-2 text-center">{cls.scores.midterm ?? "-"}</td>
                <td className="border px-4 py-2 text-center">{cls.scores.final ?? "-"}</td>
                <td className="border px-4 py-2 text-center">{cls.scores.other ?? "-"}</td>
                <td className="border px-4 py-2 text-center font-bold">{cls.scores.total ?? "-"}</td>
                <td className="border px-4 py-2 text-center font-bold">{cls.letter ?? "-"}</td>
                <td className={`border px-4 py-2 text-center font-bold ${cls.status === "failed" ? "text-red-600" : "text-green-600"}`}>
                  {cls.status ?? "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
