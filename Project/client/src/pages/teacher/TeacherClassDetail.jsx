import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, User, BookOpen, Calendar } from "lucide-react";

export default function TeacherClassDetail() {
  const { classId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [classSection, setClassSection] = useState(null);
  const [students, setStudents] = useState([]);
  const [scores, setScores] = useState({}); 

  useEffect(() => {
    const fetchClassDetail = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/classsections/detail/${classId}`);
        const data = await res.json();
        if (data.success) {
          setClassSection(data.classSection);
          setStudents(data.students);

          const initialScores = {};
          data.students.forEach((s) => {
            initialScores[s._id] = s.scores || { attendance: "", oral: "", midterm: "", final: "", other: "" };
          });
          setScores(initialScores);
        } else setClassSection(null);
      } catch (err) {
        console.error("❌ Lỗi fetch:", err);
        setClassSection(null);
      } finally {
        setLoading(false);
      }
    };
    fetchClassDetail();
  }, [classId]);

  const handleScoreChange = (studentId, key, value) => {
    let val = value === "" ? "" : Math.max(0, Math.min(10, parseFloat(value)));
    setScores(prev => ({ ...prev, [studentId]: { ...prev[studentId], [key]: val } }));
  };

  const computeTotalLetterStatus = (scoreObj) => {
    if (!scoreObj) return { total: "-", letter: "-", status: "-" };
    const { attendance=0, oral=0, midterm=0, final=0, other=0 } = scoreObj;
    if ([attendance, oral, midterm, final, other].some(v => v === "")) return { total: "-", letter: "-", status: "-" };
    const total = Math.round((attendance*0.1 + oral*0.1 + midterm*0.3 + final*0.4 + other*0.1)*100)/100;
    let letter = "-", status = "-";
    if (total >= 8.5) { letter = "A"; status = "Passed"; }
    else if (total >= 7) { letter = "B"; status = "Passed"; }
    else if (total >= 5.5) { letter = "C"; status = "Passed"; }
    else if (total >= 4) { letter = "D"; status = "Passed"; }
    else { letter = "F"; status = "Failed"; }
    return { total, letter, status };
  };

  const handleSaveScores = async () => {
    try {
      const payload = students.map((s) => ({
        studentId: s._id,
        scores: {
          attendance: scores[s._id].attendance !== "" ? parseFloat(scores[s._id].attendance) : null,
          oral: scores[s._id].oral !== "" ? parseFloat(scores[s._id].oral) : null,
          midterm: scores[s._id].midterm !== "" ? parseFloat(scores[s._id].midterm) : null,
          final: scores[s._id].final !== "" ? parseFloat(scores[s._id].final) : null,
          other: scores[s._id].other !== "" ? parseFloat(scores[s._id].other) : null,
        }
      }));

      const res = await fetch(`http://localhost:5000/api/classsections/${classId}/scores`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) alert("Cập nhật điểm thành công!");
      else alert("Có lỗi xảy ra khi lưu điểm.");
    } catch (err) {
      console.error("❌ Lỗi lưu điểm:", err);
      alert("Có lỗi xảy ra khi lưu điểm.");
    }
  };

  if (loading) return <p className="text-center mt-6">Đang tải dữ liệu...</p>;
  if (!classSection) return <p className="text-center mt-6">Lớp học không tồn tại</p>;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-blue-600 hover:underline font-medium"
      >
        <ChevronLeft className="w-5 h-5" /> Quay lại danh sách lớp
      </button>

      {/* Thông tin lớp */}
      <div className="bg-white p-6 rounded-xl shadow-md space-y-4 border border-gray-200">
        <h1 className="text-3xl font-bold text-blue-600">{classSection.classCode}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          <p className="flex items-center gap-2"><BookOpen className="w-5 h-5 text-blue-500" /> Môn học: {classSection.courseId?.name}</p>
          <p className="flex items-center gap-2"><BookOpen className="w-5 h-5 text-green-500" /> Mã môn: {classSection.courseId?.code}</p>
          <p className="flex items-center gap-2"><Calendar className="w-5 h-5 text-purple-500" /> Học kỳ: {classSection.semesterId?.name} - {classSection.semesterId?.year}</p>
          <p className="flex items-center gap-2"><User className="w-5 h-5 text-red-500" /> Giảng viên: {classSection.teacherId?.fullName}</p>
          <p className="flex items-center gap-2"><User className="w-5 h-5 text-yellow-500" /> Số sinh viên: {students.length}/{classSection.maxStudents}</p>
        </div>
      </div>

      {/* Danh sách sinh viên & nhập điểm */}
      <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Danh sách sinh viên & Nhập điểm</h2>
        <div className="overflow-x-auto rounded-lg">
          <table className="w-full table-auto text-gray-700 border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Mã SV</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Họ và tên</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Chuyên cần</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Miệng</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Giữa kỳ</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Cuối kỳ</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Khác</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Tổng</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Letter</th>
                <th className="border px-4 py-2 sticky top-0 bg-gray-100 z-10">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => {
                const { total, letter, status } = computeTotalLetterStatus(scores[s._id]);
                return (
                  <tr key={s._id} className="hover:bg-gray-50 transition">
                    <td className="border px-4 py-2">{s.studentCode || s.userId}</td>
                    <td className="border px-4 py-2 font-medium">{s.fullName}</td>
                    {["attendance","oral","midterm","final","other"].map(key => (
                      <td key={key} className="border px-2 py-1">
                        <input
                          type="number"
                          min={0} max={10}
                          step={0.1}
                          value={scores[s._id]?.[key] ?? ""}
                          onChange={e => handleScoreChange(s._id, key, e.target.value)}
                          className="w-16 border rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                        />
                      </td>
                    ))}
                    <td className="border px-4 py-2 text-center font-bold">{total}</td>
                    <td className="border px-4 py-2 text-center font-bold">{letter}</td>
                    <td className={`border px-4 py-2 text-center font-bold ${status === "Failed" ? "text-red-600" : "text-green-600"}`}>{status}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {students.length > 0 && (
          <button
            onClick={handleSaveScores}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Lưu điểm
          </button>
        )}

        {students.length === 0 && <p className="text-center text-gray-500 py-4">Chưa có sinh viên nào trong lớp</p>}
      </div>
    </div>
  );
}
