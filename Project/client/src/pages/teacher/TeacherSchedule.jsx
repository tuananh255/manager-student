import React, { useEffect, useState } from "react";
import { Calendar } from "lucide-react";

export default function TeacherSchedule() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState("all"); // all / study / exam
  const [currentDate, setCurrentDate] = useState(new Date());

  const sessions = [
    { key: "morning", label: "Sáng" },
    { key: "afternoon", label: "Chiều" },
    { key: "evening", label: "Tối" },
  ];

  const getStartOfWeek = (date) => {
    const d = new Date(date);
    const day = d.getDay(); // CN = 0
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  };

  const startOfWeek = getStartOfWeek(currentDate);
  const weekDays = [...Array(7)].map((_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    return d;
  });

  const prevWeek = () => setCurrentDate(new Date(currentDate.setDate(currentDate.getDate() - 7)));
  const nextWeek = () => setCurrentDate(new Date(currentDate.setDate(currentDate.getDate() + 7)));

  const formatDate = (d) =>
    `${d.getDate().toString().padStart(2, "0")}-${(d.getMonth() + 1).toString().padStart(2, "0")}-${d.getFullYear()}`;

useEffect(() => {
  const fetchSchedules = async () => {
    try {
      const teacher = JSON.parse(sessionStorage.getItem("user"));
      const teacherId = teacher?.teacherProfile?._id;
      if (!teacherId) return;

      // Gọi API đúng
      const res = await fetch(`http://localhost:5000/api/schedules/teacher/${teacherId}`);
      const data = await res.json();

      // Chuyển date string sang Date object
      const schedulesWithDate = data.map(s => ({ ...s, date: new Date(s.date) }));
      setSchedules(Array.isArray(schedulesWithDate) ? schedulesWithDate : []);
    } catch (err) {
      console.error("❌ Lỗi fetch schedules:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchSchedules();
}, [currentDate]);

  const getScheduleForDay = (day, session) =>
    schedules.filter((s) => {
      if (selectedType !== "all" && selectedType !== s.type) return false;
      const sDate = new Date(s.date);
      return sDate.toDateString() === day.toDateString() && s.session === session;
    });

  const renderCell = (items) => {
    if (!items.length) return <span className="text-gray-300 text-xs">—</span>;
    return items.map((s) => (
      <div
        key={s._id}
        className={`p-2 mb-2 rounded-lg shadow-sm text-xs transition-all duration-200
          ${s.type === "exam"
            ? "bg-yellow-50 text-yellow-800 border border-yellow-200 hover:bg-yellow-100"
            : "bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100"}
        `}
      >
        <p className="font-semibold truncate">{s.subjectName || s.classId?.courseId?.name}</p>
        <p className="truncate text-gray-600">Lớp: {s.className || s.classId?.classCode}</p>
        <p className="truncate text-gray-600">Phòng: {s.room || "Chưa phân công"}</p>
      </div>
    ));
  };

  if (loading) return <p className="text-gray-500 text-center mt-6">Đang tải dữ liệu...</p>;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-10 h-10 text-blue-600" />
        <h1 className="text-3xl font-bold text-blue-600">Thời khóa biểu tuần</h1>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 items-center mb-6">
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="border rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-400"
        >
          <option value="all">Tất cả</option>
          <option value="study">Lịch học</option>
          <option value="exam">Lịch thi</option>
        </select>

        <input
          type="date"
          value={currentDate.toISOString().substring(0, 10)}
          onChange={(e) => setCurrentDate(new Date(e.target.value))}
          className="border rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-400"
        />

        <button onClick={prevWeek} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
          ⬅ Trở lại
        </button>
        <button onClick={nextWeek} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
          Tiếp theo ➡
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-sm">
        <table className="w-full border-collapse border border-gray-200 text-sm">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="border p-2 bg-gray-200">Buổi</th>
              {weekDays.map((d, i) => (
                <th key={i} className="border p-2 text-center">
                  {d.toLocaleDateString("vi-VN", { weekday: "short" })} <br /> {formatDate(d)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.key} className="hover:bg-gray-50">
                <td className="border p-2 font-semibold">{session.label}</td>
                {weekDays.map((day, i) => (
                  <td key={i} className="border p-2 align-top min-w-[120px]">
                    {renderCell(getScheduleForDay(day, session.key))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {schedules.length === 0 && (
          <p className="text-gray-500 text-center mt-4">Chưa có lịch học/thi nào</p>
        )}
      </div>
    </div>
  );
}
