import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { PlusCircle, XCircle, Save } from "lucide-react";

export default function FacultyPage() {
  const [faculties, setFaculties] = useState([]);
  const [form, setForm] = useState({ name: "", code: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // 📍 Lấy danh sách khoa
  const fetchFaculties = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/faculties");
      setFaculties(res.data);
    } catch (err) {
      toast.error("Không thể tải danh sách khoa");
    }
  };

  useEffect(() => {
    fetchFaculties();
  }, []);

  // 📍 Xử lý nhập liệu
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📍 Thêm hoặc Cập nhật khoa
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/faculties/${editingId}`, form);
        toast.success("Cập nhật khoa thành công");
      } else {
        await axios.post("http://localhost:5000/api/faculties", form);
        toast.success("Thêm khoa thành công");
      }
      setForm({ name: "", code: "", description: "" });
      setEditingId(null);
      setShowForm(false);
      fetchFaculties();
    } catch (err) {
      toast.error("Lỗi khi lưu khoa");
    }
  };

  // 📍 Chọn khoa để sửa
  const handleEdit = (faculty) => {
    setForm({ name: faculty.name, code: faculty.code, description: faculty.description });
    setEditingId(faculty._id);
    setShowForm(true);
  };

  // 📍 Xoá khoa
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xoá khoa này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/faculties/${id}`);
      toast.success("Xoá khoa thành công");
      fetchFaculties();
    } catch (err) {
      toast.error("Lỗi khi xoá khoa");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Quản lý Khoa</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          <PlusCircle className="w-4 h-4 mr-2" />
          {showForm ? "Đóng form" : "Thêm khoa"}
        </Button>
      </div>

      {/* Form thêm / sửa */}
      {showForm && (
        <Card className="border shadow-md">
          <CardHeader>
            <CardTitle>{editingId ? "Cập nhật khoa" : "Thêm khoa mới"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Tên khoa</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Nhập tên khoa"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="code">Mã khoa</Label>
                <Input
                  id="code"
                  name="code"
                  placeholder="Nhập mã khoa"
                  value={form.code}
                  onChange={handleChange}
                />
              </div>
              <div>
                <Label htmlFor="description">Mô tả</Label>
                <Input
                  id="description"
                  name="description"
                  placeholder="Mô tả khoa"
                  value={form.description}
                  onChange={handleChange}
                />
              </div>
              <div className="flex space-x-3">
                <Button type="submit" className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  {editingId ? "Lưu thay đổi" : "Thêm mới"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="flex items-center gap-2"
                  onClick={() => {
                    setForm({ name: "", code: "", description: "" });
                    setEditingId(null);
                    setShowForm(false);
                  }}
                >
                  <XCircle className="w-4 h-4" />
                  Hủy
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Danh sách khoa */}
      <Card>
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-3">Danh sách khoa</h2>
          <table className="w-full border border-gray-200 rounded-md overflow-hidden">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border px-3 py-2">Tên khoa</th>
                <th className="border px-3 py-2">Mã khoa</th>
                <th className="border px-3 py-2">Mô tả</th>
                <th className="border px-3 py-2 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {faculties.map((f) => (
                <tr key={f._id} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">{f.name}</td>
                  <td className="border px-3 py-2">{f.code}</td>
                  <td className="border px-3 py-2">{f.description}</td>
                  <td className="border px-3 py-2 space-x-2 text-center">
                    <div className="flex justify-center gap-2">
                        <Button
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-1 text-blue-600 border-blue-200 hover:bg-blue-50"
                        onClick={() => handleEdit(f)}
                        >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13h3l9-9a1.5 1.5 0 00-3-3l-9 9v3z" />
                        </svg>
                        Sửa
                        </Button>

                        <Button
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-1 text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => handleDelete(f._id)}
                        >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4" />
                        </svg>
                        Xoá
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
