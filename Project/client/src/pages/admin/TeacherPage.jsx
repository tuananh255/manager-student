import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import TeacherForm from "../../components/admin/FormTeacher";
import TeacherTable from "../../components/admin/TeacherTable";

export default function TeacherPage() {
  const [teachers, setTeachers] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [majors, setMajors] = useState([]);
  const [form, setForm] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [open, setOpen] = useState(false);

  const fetchData = async () => {
    try {
      const [teacherRes, facultyRes, majorRes] = await Promise.all([
        axios.get("http://localhost:5000/api/teachers"),
        axios.get("http://localhost:5000/api/faculties"),
        axios.get("http://localhost:5000/api/majors"),
      ]);
      setTeachers(teacherRes.data);
      setFaculties(facultyRes.data);
      setMajors(majorRes.data);
    } catch (err) {
      console.error(err);
      toast.error("Không thể tải dữ liệu");
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async (data) => {
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/teachers/${editingId}`, data);
        toast.success("Cập nhật giảng viên thành công");
      } else {
        await axios.post("http://localhost:5000/api/teachers", data);
        toast.success("Thêm giảng viên thành công");
      }
      setOpen(false);
      setEditingId(null);
      fetchData();
    } catch (err) {
      toast.error("Lỗi khi lưu giảng viên: " + err.response?.data?.error || err.message);
    }
  };

  const handleEdit = (teacher) => {
    setForm(teacher);
    setEditingId(teacher._id);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xoá giảng viên này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/teachers/${id}`);
      toast.success("Xoá giảng viên thành công");
      fetchData();
    } catch {
      toast.error("Lỗi khi xoá giảng viên");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Quản lý Giảng viên</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingId(null); setForm(null); }}>
              + Thêm giảng viên
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Cập nhật giảng viên" : "Thêm giảng viên"}</DialogTitle>
            </DialogHeader>
            <TeacherForm
              faculties={faculties}
              majors={majors}
              defaultValues={form}
              onSave={handleSave}
              onCancel={() => setOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danh sách Giảng viên</CardTitle>
        </CardHeader>
        <CardContent>
          <TeacherTable teachers={teachers} onEdit={handleEdit} onDelete={handleDelete} />
        </CardContent>
      </Card>
    </div>
  );
}
