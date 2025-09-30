import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Calendar, Plus, Edit, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function ScheduleManagement() {
  const [schedules, setSchedules] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    classId: "",
    teacherId: "",
    date: new Date(),
    session: "morning",
    period: "",
    type: "study",
    room: "",
    subjectName: "",
    className: "",
  });
  const [classSections, setClassSections] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: "date", direction: "asc" });

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/classsections");
      const allSchedules = [];
      res.data.forEach((cls) => {
        cls.schedule?.forEach((s, index) => {
          allSchedules.push({
            ...s,
            classId: cls._id,
            className: cls.classCode,
            teacherId: s.teacherId,
            scheduleIndex: index,
          });
        });
      });
      setSchedules(allSchedules);
      setClassSections(res.data);
    } catch (err) {
      console.error("Lỗi load schedules:", err);
    }
  };

  const handleOpenDrawer = (schedule = null) => {
    setEditingSchedule(schedule);
    setEditingIndex(schedule?.scheduleIndex ?? null);
    setDrawerOpen(true);

    if (schedule) {
      setFormData({
        classId: schedule.classId || "",
        teacherId: schedule.teacherId?._id || schedule.teacherId || "",
        date: new Date(schedule.date),
        session: schedule.session || "morning",
        period: schedule.period || "",
        type: schedule.type || "study",
        room: schedule.room || "",
        subjectName: schedule.subjectName || "",
        className: schedule.className || "",
      });
    } else {
      setFormData({
        classId: "",
        teacherId: "",
        date: new Date(),
        session: "morning",
        period: "",
        type: "study",
        room: "",
        subjectName: "",
        className: "",
      });
    }
  };

  const handleClassChange = (e) => {
    const selected = classSections.find((cls) => cls._id === e.target.value);
    setFormData((prev) => ({
      ...prev,
      classId: e.target.value,
      teacherId: selected?.teacherId?._id || "",
      className: selected?.classCode || "",
      subjectName: selected?.courseId?.name || "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSchedule) {
        await axios.put(
          `http://localhost:5000/api/schedules/${formData.classId}/${editingIndex}`,
          formData
        );
      } else {
        await axios.post("http://localhost:5000/api/schedules", formData);
      }
      setDrawerOpen(false);
      setEditingSchedule(null);
      setEditingIndex(null);
      fetchSchedules();
    } catch (err) {
      console.error("Lỗi thêm/cập nhật lịch:", err);
    }
  };

  const handleDelete = async (classId, scheduleIndex) => {
    if (!confirm("Bạn có chắc muốn xóa lịch này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/schedules/${classId}/${scheduleIndex}`);
      fetchSchedules();
    } catch (err) {
      console.error("Lỗi xóa lịch:", err);
    }
  };

  const sortedSchedules = React.useMemo(() => {
    let sortable = [...schedules];
    if (sortConfig.key) {
      sortable.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (sortConfig.key === "date") {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        }
        if (typeof aValue === "object") aValue = aValue?.name || aValue?.fullName || "";
        if (typeof bValue === "object") bValue = bValue?.name || bValue?.fullName || "";

        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortable;
  }, [schedules, sortConfig]);

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key, direction });
  };

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === "asc" ? (
      <ChevronUp className="inline w-3 h-3 ml-1" />
    ) : (
      <ChevronDown className="inline w-3 h-3 ml-1" />
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Calendar className="w-6 h-6 text-blue-600" /> Quản lý Thời khóa biểu
        </h1>
        <Button onClick={() => handleOpenDrawer()}>
          <Plus className="w-4 h-4 mr-1" /> Thêm lịch
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border rounded-lg bg-white divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left cursor-pointer" onClick={() => requestSort("date")}>
                Ngày {renderSortIcon("date")}
              </th>
              <th className="px-4 py-2 text-left cursor-pointer" onClick={() => requestSort("session")}>
                Ca/Tiết {renderSortIcon("session")}
              </th>
              <th className="px-4 py-2 text-left cursor-pointer" onClick={() => requestSort("subjectName")}>
                Môn {renderSortIcon("subjectName")}
              </th>
              <th className="px-4 py-2 text-left cursor-pointer" onClick={() => requestSort("className")}>
                Lớp {renderSortIcon("className")}
              </th>
              <th className="px-4 py-2 text-left cursor-pointer" onClick={() => requestSort("teacherId")}>
                GV {renderSortIcon("teacherId")}
              </th>
              <th className="px-4 py-2 text-left">Phòng</th>
              <th className="px-4 py-2 text-left">Loại</th>
              <th className="px-4 py-2 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {sortedSchedules.map((s) => (
              <tr key={`${s.classId}-${s.scheduleIndex}`} className="hover:bg-gray-50">
                <td className="px-4 py-2">
                  {new Date(s.date).toLocaleDateString("vi-VN", {
                    weekday: "short",
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </td>
                <td className="px-4 py-2">
                  {s.session === "morning" ? "Sáng" : s.session === "afternoon" ? "Chiều" : "Tối"} • {s.period}
                </td>
                <td className="px-4 py-2">{s.subjectName}</td>
                <td className="px-4 py-2">{s.className}</td>
                <td className="px-4 py-2">{s.teacherId?.fullName || "Chưa phân công"}</td>
                <td className="px-4 py-2">{s.room || "Chưa có"}</td>
                <td className="px-4 py-2">{s.type === "study" ? "Lịch học" : "Lịch thi"}</td>
                <td className="px-4 py-2 text-center space-x-2">
                  <Button size="sm" variant="outline" onClick={() => handleOpenDrawer(s)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(s.classId, s.scheduleIndex)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Drawer Form */}
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent className="max-w-md p-6 z-[1000]">
          <DrawerHeader>
            <DrawerTitle>{editingSchedule ? "Cập nhật lịch" : "Thêm lịch mới"}</DrawerTitle>
          </DrawerHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <label className="block text-sm mb-1">Chọn lớp học phần</label>
              <select
                className="border rounded-lg px-3 py-2 w-full"
                value={formData.classId}
                onChange={handleClassChange}
                required
              >
                <option value="">-- Chọn --</option>
                {classSections.map((cls) => (
                  <option key={cls._id} value={cls._id}>
                    {cls.classCode} - {cls.courseId?.name} (GV: {cls.teacherId?.fullName || "Chưa phân công"})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Ngày</label>
              <DatePicker
                selected={formData.date}
                onChange={(date) => setFormData({ ...formData, date })}
                className="border rounded-lg px-3 py-2 w-full"
                dateFormat="dd/MM/yyyy"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Ca học</label>
              <select
                className="border rounded-lg px-3 py-2 w-full"
                value={formData.session}
                onChange={(e) => setFormData({ ...formData, session: e.target.value })}
              >
                <option value="morning">Sáng</option>
                <option value="afternoon">Chiều</option>
                <option value="evening">Tối</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Tiết</label>
              <input
                type="text"
                placeholder="Ví dụ: Tiết 1-3"
                className="border rounded-lg px-3 py-2 w-full"
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Phòng</label>
              <input
                type="text"
                className="border rounded-lg px-3 py-2 w-full"
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Loại</label>
              <select
                className="border rounded-lg px-3 py-2 w-full"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="study">Lịch học</option>
                <option value="exam">Lịch thi</option>
              </select>
            </div>

            <Button type="submit" className="w-full mt-2">{editingSchedule ? "Cập nhật" : "Thêm mới"}</Button>
          </form>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
