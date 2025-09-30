import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";

export default function SemesterList() {
  const [semesters, setSemesters] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSemester, setEditingSemester] = useState(null); // null = thêm mới
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    year: "",
    startDate: "",
    endDate: "",
    registrationStart: "",
    registrationEnd: "",
    status: "upcoming",
  });

  useEffect(() => {
    fetchSemesters();
  }, []);

  const fetchSemesters = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/semesters");
      setSemesters(res.data);
    } catch (err) {
      console.error("Error fetching semesters:", err);
      toast.error("Không thể tải danh sách học kỳ");
    } finally {
      setLoading(false);
    }
  };

  // Mở modal thêm/sửa
  const openModal = (semester = null) => {
    if (semester) {
      setEditingSemester(semester);
      setFormData({
        name: semester.name,
        code: semester.code,
        year: semester.year,
        startDate: semester.startDate?.slice(0, 10) || "",
        endDate: semester.endDate?.slice(0, 10) || "",
        registrationStart: semester.registrationStart?.slice(0, 10) || "",
        registrationEnd: semester.registrationEnd?.slice(0, 10) || "",
        status: semester.status,
      });
    } else {
      setEditingSemester(null);
      setFormData({
        name: "",
        code: "",
        year: "",
        startDate: "",
        endDate: "",
        registrationStart: "",
        registrationEnd: "",
        status: "upcoming",
      });
    }
    setIsModalOpen(true);
  };

  // Lưu học kỳ (thêm mới hoặc cập nhật)
  const handleSave = async () => {
    try {
      if (editingSemester) {
        // update
        await axios.put(
          `http://localhost:5000/api/semesters/${editingSemester._id}`,
          formData
        );
        toast.success("Cập nhật học kỳ thành công");
      } else {
        // create
        await axios.post("http://localhost:5000/api/semesters", formData);
        toast.success("Thêm học kỳ mới thành công");
      }
      setIsModalOpen(false);
      fetchSemesters();
    } catch (err) {
      console.error("Error saving semester:", err);
      toast.error(
        err.response?.data?.message || "Lỗi khi lưu học kỳ"
      );
    }
  };

  // Xoá học kỳ
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xoá học kỳ này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/semesters/${id}`);
      toast.success("Xoá học kỳ thành công");
      fetchSemesters();
    } catch (err) {
      console.error("Error deleting semester:", err);
      toast.error("Xoá học kỳ thất bại");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">📚 Danh sách học kỳ</h1>
        <Button onClick={() => openModal()}>➕ Thêm học kỳ</Button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <Loader2 className="animate-spin w-6 h-6" />
        </div>
      ) : semesters.length === 0 ? (
        <p className="text-gray-500">Chưa có học kỳ nào</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {semesters.map((semester) => (
            <Card key={semester._id} className="shadow-md">
              <CardContent className="p-4">
                <h2 className="text-lg font-semibold">{semester.name}</h2>
                <p className="text-sm text-gray-600">Mã học kỳ: {semester.code}</p>
                <p className="text-sm">Năm học: {semester.year}</p>
                <p className="text-sm">
                  Bắt đầu: {new Date(semester.startDate).toLocaleDateString()}
                </p>
                <p className="text-sm">
                  Kết thúc: {new Date(semester.endDate).toLocaleDateString()}
                </p>
                <p className="text-sm">
                  Đăng ký:{" "}
                  {semester.registrationStart
                    ? new Date(semester.registrationStart).toLocaleDateString()
                    : "Chưa đặt"}{" "}
                  →{" "}
                  {semester.registrationEnd
                    ? new Date(semester.registrationEnd).toLocaleDateString()
                    : "Chưa đặt"}
                </p>
                <p
                  className={`mt-2 text-sm font-medium ${
                    semester.status === "active"
                      ? "text-green-600"
                      : semester.status === "upcoming"
                      ? "text-blue-600"
                      : "text-red-600"
                  }`}
                >
                  {semester.status === "active"
                    ? "Đang diễn ra"
                    : semester.status === "upcoming"
                    ? "Sắp tới"
                    : "Đã kết thúc"}
                </p>
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openModal(semester)}
                  >
                    ✏️ Sửa
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(semester._id)}
                  >
                    🗑️ Xoá
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Modal thêm/sửa học kỳ */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">
              {editingSemester ? "✏️ Sửa học kỳ" : "➕ Thêm học kỳ"}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <input
                className="border p-2 rounded"
                placeholder="Tên học kỳ"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              <input
                className="border p-2 rounded"
                placeholder="Mã học kỳ"
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
              />
              <input
                className="border p-2 rounded col-span-2"
                placeholder="Năm học"
                value={formData.year}
                onChange={(e) =>
                  setFormData({ ...formData, year: e.target.value })
                }
              />
              <label className="text-sm">Ngày bắt đầu</label>
              <input
                type="date"
                className="border p-2 rounded"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
              />
              <label className="text-sm">Ngày kết thúc</label>
              <input
                type="date"
                className="border p-2 rounded"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
              />
              <label className="text-sm">Mở đăng ký</label>
              <input
                type="date"
                className="border p-2 rounded"
                value={formData.registrationStart}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    registrationStart: e.target.value,
                  })
                }
              />
              <label className="text-sm">Đóng đăng ký</label>
              <input
                type="date"
                className="border p-2 rounded"
                value={formData.registrationEnd}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    registrationEnd: e.target.value,
                  })
                }
              />
              <select
                className="border p-2 rounded col-span-2"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="upcoming">Sắp tới</option>
                <option value="active">Đang diễn ra</option>
                <option value="closed">Đã kết thúc</option>
              </select>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                ❌ Huỷ
              </Button>
              <Button onClick={handleSave}>💾 Lưu</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
