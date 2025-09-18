import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function MajorPage() {
  const [majors, setMajors] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [form, setForm] = useState({ name: "", code: "", description: "", facultyId: "" });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // 📍 API gọi danh sách ngành
  const fetchMajors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/majors");
      setMajors(res.data);
    } catch {
      toast.error("Không thể tải danh sách ngành");
    }
  };

  // 📍 API gọi danh sách khoa
  const fetchFaculties = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/faculties");
      setFaculties(res.data);
    } catch {
      toast.error("Không thể tải danh sách khoa");
    }
  };

  useEffect(() => {
    fetchMajors();
    fetchFaculties();
  }, []);

  // 📍 Xử lý nhập liệu
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSelectFaculty = (value) => setForm({ ...form, facultyId: value });

  // 📍 Submit thêm / sửa
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/majors/${editingId}`, form);
        toast.success("Cập nhật ngành thành công");
      } else {
        await axios.post("http://localhost:5000/api/majors", form);
        toast.success("Thêm ngành thành công");
      }
      setForm({ name: "", code: "", description: "", facultyId: "" });
      setEditingId(null);
      setShowForm(false);
      fetchMajors();
    } catch {
      toast.error("Lỗi khi lưu ngành");
    }
  };

  // 📍 Chọn ngành để sửa
  const handleEdit = (m) => {
    setForm({
      name: m.name,
      code: m.code,
      description: m.description,
      facultyId: m.facultyId?._id || "",
    });
    setEditingId(m._id);
    setShowForm(true);
  };

  // 📍 Xoá ngành
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xoá ngành này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/majors/${id}`);
      toast.success("Xoá ngành thành công");
      fetchMajors();
    } catch {
      toast.error("Lỗi khi xoá ngành");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Quản lý Ngành</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Đóng form" : "➕ Thêm ngành mới"}
        </Button>
      </div>

      {/* Form */}
      {showForm && (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>{editingId ? "Cập nhật ngành" : "Thêm ngành mới"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Tên ngành</Label>
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ví dụ: Công nghệ phần mềm"
                  required
                />
              </div>
              <div>
                <Label>Mã ngành</Label>
                <Input
                  name="code"
                  value={form.code}
                  onChange={handleChange}
                  placeholder="CNPM01"
                />
              </div>
              <div>
                <Label>Khoa</Label>
                <Select value={form.facultyId} onValueChange={handleSelectFaculty}>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn khoa" />
                  </SelectTrigger>
                  <SelectContent>
                    {faculties.map((f) => (
                      <SelectItem key={f._id} value={f._id}>
                        {f.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Mô tả</Label>
                <Input
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Nhập mô tả ngắn..."
                />
              </div>

              <div className="col-span-full flex gap-3 mt-3">
                <Button type="submit">{editingId ? "Cập nhật" : "Thêm mới"}</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setForm({ name: "", code: "", description: "", facultyId: "" });
                    setEditingId(null);
                    setShowForm(false);
                  }}
                >
                  Hủy
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Danh sách ngành */}
      <Card className="shadow-lg">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-3">Danh sách ngành</h2>
          <table className="w-full border border-gray-200 text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border px-3 py-2">Tên ngành</th>
                <th className="border px-3 py-2">Mã ngành</th>
                <th className="border px-3 py-2">Khoa</th>
                <th className="border px-3 py-2">Mô tả</th>
                <th className="border px-3 py-2 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {majors.map((m) => (
                <tr key={m._id} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">{m.name}</td>
                  <td className="border px-3 py-2">{m.code}</td>
                  <td className="border px-3 py-2">{m.facultyId?.name || "—"}</td>
                  <td className="border px-3 py-2">{m.description}</td>
                  <td className="border px-3 py-2">
                    <div className="flex justify-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-blue-600 border-blue-200 hover:bg-blue-50"
                        onClick={() => handleEdit(m)}
                      >
                        ✏️ Sửa
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => handleDelete(m._id)}
                      >
                        🗑 Xóa
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
