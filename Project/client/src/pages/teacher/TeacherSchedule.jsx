import React, { useState, useEffect } from "react";
import { Calendar, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TeacherSchedule() {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    // Giả lập dữ liệu lịch của giáo viên
    const demoSchedules = [
      {
        id: 1,
        date: "2025-09-15",
        session: "morning",
        period: "Tiết 1-3",
        type: "study",
        subjectName: "Toán cao cấp",
        className: "CTK44A",
        room: "A101",
      },
      {
        id: 2,
        date: "2025-09-16",
        session: "afternoon",
        period: "Tiết 4-6",
        type: "exam",
        subjectName: "Cơ sở dữ liệu",
        className: "CTK44B",
        room: "Hội trường",
      },
    ];
    setSchedules(demoSchedules);
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-7 h-7 text-blue-600" />
        <h1 className="text-3xl font-bold text-blue-600">Thời khóa biểu</h1>
      </div>

      {/* Lịch theo cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schedules.map((s) => (
          <div
            key={s.id}
            className="p-4 rounded-xl border shadow-sm hover:shadow-md transition bg-white"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-blue-600">{s.subjectName}</h2>
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  s.type === "study"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {s.type === "study" ? "Lịch học" : "Lịch thi"}
              </span>
            </div>
            <p className="text-sm mt-1 text-gray-600">
              {s.date} • {s.session} • {s.period}
            </p>
            <p className="text-sm">Lớp: {s.className}</p>
            <p className="text-sm">Phòng: {s.room}</p>

            
          </div>
        ))}

        {schedules.length === 0 && (
          <p className="text-gray-500 col-span-full text-center">
            Chưa có lịch học/thi nào
          </p>
        )}
      </div>
    </div>
  );
}
