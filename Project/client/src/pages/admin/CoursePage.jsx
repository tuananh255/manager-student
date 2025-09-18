import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import CourseForm from "../../components/admin/CourseForm";
import CourseTable from "../../components/admin/CourseTable";

export default function CoursePage() {
  const [courses, setCourses] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [majors, setMajors] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [form, setForm] = useState({ code:"", name:"", credit:3, program:"", description:"", majorId:"", teacherIds:[], prerequisites:[] });
  const [editingId, setEditingId] = useState(null);
  const [open, setOpen] = useState(false);

  const fetchData = async () => {
    try {
      const [courseRes, facultyRes, majorRes, teacherRes] = await Promise.all([
        axios.get("http://localhost:5000/api/courses"),
        axios.get("http://localhost:5000/api/faculties"),
        axios.get("http://localhost:5000/api/majors"),
        axios.get("http://localhost:5000/api/teachers"),
      ]);
      setCourses(courseRes.data);
      setFaculties(facultyRes.data);
      setMajors(majorRes.data);
      setTeachers(teacherRes.data);
    } catch {
      toast.error("Không thể tải dữ liệu");
    }
  };

  useEffect(() => { fetchData(); }, []);
useEffect(() => {
  if (form.majorId) {
    setFilteredTeachers(
      teachers.filter(t => 
        t.majorIds?.some(m => m._id?.toString() === form.majorId)
      )
    );
  } else {
    setFilteredTeachers([]);
  }
}, [form.majorId, teachers]);


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) await axios.put(`http://localhost:5000/api/courses/${editingId}`, form);
      else await axios.post("http://localhost:5000/api/courses", form);
      toast.success(editingId ? "Cập nhật môn học thành công" : "Thêm môn học thành công");
      setForm({ code:"", name:"", credit:3, program:"", description:"", majorId:"", teacherIds:[], prerequisites:[] });
      setEditingId(null);
      setOpen(false);
      fetchData();
    } catch {
      toast.error("Lỗi khi lưu môn học");
    }
  };

  const handleEdit = (course) => {
    setForm({
      code: course.code,
      name: course.name,
      credit: course.credit,
      program: course.program || "",
      description: course.description || "",
      majorId: course.majorId?._id || "",
      teacherIds: course.teacherIds?.map(t => t._id) || [],
      prerequisites: course.prerequisites?.map(p => p._id) || [],
    });
    setEditingId(course._id);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xoá môn học này?")) return;
    try { await axios.delete(`http://localhost:5000/api/courses/${id}`); toast.success("Xoá môn học thành công"); fetchData(); }
    catch { toast.error("Lỗi khi xoá môn học"); }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Quản lý Môn học</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>+ Thêm môn học</Button>
          </DialogTrigger>
          <CourseForm
            open={open}
            setOpen={setOpen}
            form={form}
            setForm={setForm}
            majors={majors}
            faculties={faculties}
            filteredTeachers={filteredTeachers}
            onSubmit={handleSubmit}
            editingId={editingId}
            setEditingId={setEditingId}
          />
        </Dialog>
      </div>
      <CourseTable courses={courses} handleEdit={handleEdit} handleDelete={handleDelete} />
    </div>
  );
}
