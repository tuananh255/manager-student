import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Meta from "../components/Meta";
import { scheduleData, weekDaysLabel } from "../data";

export default function ScheduleByWeek() {
  const location = useLocation();

  // Xác định type mặc định dựa trên URL
  const defaultType = location.pathname.includes("lich-thi-theo-tuan")
    ? "exam"
    : "all";

  const [selectedType, setSelectedType] = useState(defaultType);
  const [currentDate, setCurrentDate] = useState(new Date());

  // Hàm lấy ngày đầu tuần (thứ 2)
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

  const prevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const formatDate = (d) => {
    return `${d.getDate().toString().padStart(2, "0")}-${(d.getMonth() + 1)
      .toString()
      .padStart(2, "0")}-${d.getFullYear()}`;
  };


  const renderCell = (data) => {
    if (!data) return null;

    // Ẩn khi lọc
    if (selectedType !== "all" && selectedType !== data.type) return null;

    const isExam = data.type === "exam";
    return (
      <div
        className={`p-2 rounded-md text-xs ${
          isExam
            ? "bg-yellow-50 text-yellow-700 border border-yellow-300"
            : "bg-indigo-50 text-indigo-700 border border-indigo-300"
        }`}
      >
        <p className="font-semibold">{data.subject}</p>
        <p>Lớp: {data.class}</p>
        <p>{data.period}</p>
        <p>Phòng: {data.room}</p>
        <p>GV: {data.teacher}</p>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6 text-black">
      <Meta title="Lịch theo tuần" description="Lịch học và thi theo tuần" />

      {/* Bộ lọc */}
      <div className="flex flex-wrap gap-4 items-center">
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="all">Tất cả</option>
          <option value="study">Lịch học</option>
          <option value="exam">Lịch thi</option>
        </select>

        <input
          type="date"
          value={currentDate.toISOString().substring(0, 10)}
          onChange={(e) => setCurrentDate(new Date(e.target.value))}
          className="border rounded-lg px-3 py-2"
        />

        <button
          onClick={prevWeek}
          className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          ⬅ Trở lại
        </button>
        <button
          onClick={nextWeek}
          className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          Tiếp theo ➡
        </button>
      </div>

      {/* Bảng lịch */}
      <div className="overflow-x-auto">
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Ca học</th>
              {weekDays.map((day, i) => (
                <th key={i} className="border p-2">
                  {weekDaysLabel[i]} <br /> {formatDate(day)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2 font-semibold">Sáng</td>
              {weekDays.map((_, i) => (
                <td key={i} className="border p-2 align-top">
                  {renderCell(scheduleData.morning[i])}
                </td>
              ))}
            </tr>
            <tr>
              <td className="border p-2 font-semibold">Chiều</td>
              {weekDays.map((_, i) => (
                <td key={i} className="border p-2 align-top">
                  {renderCell(scheduleData.afternoon[i])}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
