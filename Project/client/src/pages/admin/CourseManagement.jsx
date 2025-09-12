import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CourseManagement() {
  const [courses, setCourses] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    credit: 3,
    program: "",
    description: "",
  });

  // Lấy danh sách môn học
  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses");
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Khi bấm thêm hoặc edit
  const handleOpenForm = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setFormData({
        code: course.code,
        name: course.name,
        credit: course.credit,
        program: course.program || "",
        description: course.description || "",
      });
    } else {
      setEditingCourse(null);
      setFormData({
        code: "",
        name: "",
        credit: 3,
        program: "",
        description: "",
      });
    }
    setOpen(true);
  };

  // Lưu form (thêm hoặc cập nhật)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await axios.put(
          `http://localhost:5000/api/courses/${editingCourse._id}`,
          formData
        );
      } else {
        await axios.post("http://localhost:5000/api/courses", formData);
      }
      setOpen(false);
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Quản lý môn học</h2>
        <Button onClick={() => handleOpenForm()}>+ Thêm môn học</Button>
      </div>

      {/* Table danh sách */}
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="border p-2">Mã môn</th>
            <th className="border p-2">Tên môn</th>
            <th className="border p-2">Số tín chỉ</th>
            <th className="border p-2">Chương trình</th>
            <th className="border p-2">Mô tả</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c._id} className="hover:bg-gray-50">
              <td className="border p-2">{c.code}</td>
              <td className="border p-2">{c.name}</td>
              <td className="border p-2">{c.credit}</td>
              <td className="border p-2">{c.program}</td>
              <td className="border p-2">{c.description}</td>
              <td className="border p-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenForm(c)}
                >
                  Sửa
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Form thêm/sửa */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCourse ? "Chỉnh sửa môn học" : "Thêm môn học"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Mã môn</Label>
              <Input
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label>Tên môn</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label>Số tín chỉ</Label>
              <Input
                type="number"
                value={formData.credit}
                onChange={(e) =>
                  setFormData({ ...formData, credit: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Chương trình</Label>
              <Input
                value={formData.program}
                onChange={(e) =>
                  setFormData({ ...formData, program: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Mô tả</Label>
              <Input
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Hủy
              </Button>
              <Button type="submit">
                {editingCourse ? "Cập nhật" : "Thêm"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
