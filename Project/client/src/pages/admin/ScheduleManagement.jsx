import React, { useState } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit, Calendar } from "lucide-react";

export default function ScheduleManagement() {
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      date: "2025-09-15",
      session: "morning",
      period: "Tiết 1-3",
      type: "study",
      subjectName: "Toán cao cấp",
      className: "CTK44A",
      room: "A101",
      teacherName: "Nguyễn Văn A",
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
      teacherName: "Trần Thị B",
    },
  ]);

  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    date: "",
    session: "morning",
    period: "",
    type: "study",
    subjectName: "",
    className: "",
    room: "",
    teacherName: "",
  });

  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawerForAdd = () => {
    setDrawerOpen(true);
    setEditingId(null);
    setFormData({
      date: "",
      session: "morning",
      period: "",
      type: "study",
      subjectName: "",
      className: "",
      room: "",
      teacherName: "",
    });
  };

  const openDrawerForEdit = (schedule) => {
    setDrawerOpen(true);
    setEditingId(schedule.id);
    setFormData(schedule);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setSchedules((prev) =>
        prev.map((s) => (s.id === editingId ? { ...formData, id: editingId } : s))
      );
    } else {
      setSchedules((prev) => [...prev, { ...formData, id: Date.now() }]);
    }
    setDrawerOpen(false);
  };

  const handleDelete = (id) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="p-6 space-y-6 text-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Calendar className="w-7 h-7 text-blue-600" />
          Quản lý Thời khóa biểu
        </h1>
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerTrigger asChild>
            <Button onClick={openDrawerForAdd} className="flex items-center gap-2">
              <Plus className="w-4 h-4" /> Thêm lịch
            </Button>
          </DrawerTrigger>
          <DrawerContent className="max-w-md p-6">
            <DrawerHeader>
              <DrawerTitle>
                {editingId ? "Cập nhật lịch" : "Thêm lịch mới"}
              </DrawerTitle>
            </DrawerHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              {/* Ngày và ca học */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Ngày</label>
                  <input
                    type="date"
                    className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ca học</label>
                  <select
                    className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500"
                    value={formData.session}
                    onChange={(e) =>
                      setFormData({ ...formData, session: e.target.value })
                    }
                  >
                    <option value="morning">Sáng</option>
                    <option value="afternoon">Chiều</option>
                    <option value="evening">Tối</option>
                  </select>
                </div>
              </div>

              {/* Tiết học và loại */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Tiết</label>
                  <input
                    type="text"
                    className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500"
                    placeholder="Ví dụ: Tiết 1-3"
                    value={formData.period}
                    onChange={(e) =>
                      setFormData({ ...formData, period: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Loại</label>
                  <select
                    className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500"
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                  >
                    <option value="study">Lịch học</option>
                    <option value="exam">Lịch thi</option>
                  </select>
                </div>
              </div>

              {/* Thông tin chi tiết */}
              <div>
                <label className="block text-sm font-medium mb-1">Môn học</label>
                <input
                  type="text"
                  placeholder="Tên môn học"
                  className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500"
                  value={formData.subjectName}
                  onChange={(e) =>
                    setFormData({ ...formData, subjectName: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Lớp</label>
                <input
                  type="text"
                  placeholder="Tên lớp"
                  className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500"
                  value={formData.className}
                  onChange={(e) =>
                    setFormData({ ...formData, className: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phòng</label>
                <input
                  type="text"
                  placeholder="Phòng học"
                  className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500"
                  value={formData.room}
                  onChange={(e) =>
                    setFormData({ ...formData, room: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Giảng viên</label>
                <input
                  type="text"
                  placeholder="Tên giảng viên"
                  className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500"
                  value={formData.teacherName}
                  onChange={(e) =>
                    setFormData({ ...formData, teacherName: e.target.value })
                  }
                />
              </div>

              <Button type="submit" className="w-full mt-2">
                {editingId ? "Cập nhật" : "Thêm mới"}
              </Button>
            </form>
          </DrawerContent>
        </Drawer>
      </div>

      {/* Cards */}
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
            <p className="text-sm">GV: {s.teacherName}</p>

            <div className="flex gap-2 mt-3">
              <Button size="sm" variant="outline" onClick={() => openDrawerForEdit(s)}>
                <Edit className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleDelete(s.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
