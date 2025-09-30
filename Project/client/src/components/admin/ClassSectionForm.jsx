import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Save, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

export default function ClassSectionForm() {
  const { id } = useParams(); // lấy id từ URL nếu có (edit)
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const handleCourseChange = async (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, courseId: value, teacherId: "" }));

    if (value) {
      try {
        const res = await axios.get(`http://localhost:5000/api/teachers/by-course/${value}`);
        setTeachers(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Không thể tải giảng viên phù hợp");
      }
    } else {
      setTeachers([]);
    }
  };

  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [formData, setFormData] = useState({
    courseId: "",
    teacherId: "",
    classCode: "",
    semesterId: "",
    location: "",
    maxStudents: 60,
    status: "open",
  });

  // Lấy dữ liệu courses, teachers, semesters
  useEffect(() => {
    fetchOptions();
    if (isEdit) {
      fetchClassSection();
    }
  }, [id]);

  const fetchOptions = async () => {
    try {
      const [courseRes, teacherRes, semesterRes] = await Promise.all([
        axios.get("http://localhost:5000/api/courses"),
        axios.get("http://localhost:5000/api/teachers"),
        axios.get("http://localhost:5000/api/semesters"),
      ]);
      setCourses(courseRes.data);
      setTeachers(teacherRes.data);
      setSemesters(semesterRes.data);
    } catch (error) {
      console.error("Error fetching options:", error);
      toast.error("Không thể tải dữ liệu chọn lọc");
    }
  };

  const fetchClassSection = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/classsections/${id}`);
      const data = res.data;
      setFormData({
        courseId: data.courseId?._id || "",
        teacherId: data.teacherId?._id || "",
        classCode: data.classCode || "",
        semesterId: data.semesterId?._id || "",
        location: data.location || "",
        maxStudents: data.maxStudents || 60,
        status: data.status || "open",
      });
    } catch (error) {
      console.error("Error fetching class section:", error);
      toast.error("Không thể tải lớp học phần");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/classsections/${id}`, formData);
        toast.success("Cập nhật lớp học phần thành công!");
      } else {
        await axios.post("http://localhost:5000/api/classsections", formData);
        toast.success("Thêm lớp học phần thành công!");
      }
      navigate("/admin-dashboard/manager-class");
    } catch (error) {
      console.error("Error saving class section:", error);
      toast.error("Có lỗi xảy ra khi lưu dữ liệu.");
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className=" mx-auto bg-white rounded-xl shadow-md p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {isEdit ? "✏️ Cập nhật lớp học phần" : "➕ Thêm lớp học phần"}
          </h1>
          <button
            onClick={() => navigate("/admin-dashboard/manager-class")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
            Quay lại
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Course */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Môn học</label>
            <select
              name="courseId"
              value={formData.courseId}
              onChange={handleCourseChange}
              className="w-full border rounded-lg px-4 py-2"
              required
            >
              <option value="">-- Chọn môn học --</option>
              {courses.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Teacher */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Giảng viên</label>
            <select
              name="teacherId"
              value={formData.teacherId}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">-- Chọn giảng viên --</option>
              {teachers.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.fullName}
                </option>
              ))}
            </select>
          </div>

          {/* Semester */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Học kỳ</label>
            <select
              name="semesterId"
              value={formData.semesterId}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
              required
            >
              <option value="">-- Chọn học kỳ --</option>
              {semesters.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} ({s.year})
                </option>
              ))}
            </select>
          </div>

          {/* Class Code */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Mã lớp học phần</label>
            <input
              type="text"
              name="classCode"
              value={formData.classCode}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
              placeholder="VD: CT101"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Cơ sở</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
              placeholder="VD: CS1 - Quận 1"
            />
          </div>

          {/* Max Students */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Số SV tối đa</label>
            <input
              type="number"
              name="maxStudents"
              value={formData.maxStudents}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Trạng thái</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="open">Đang mở</option>
              <option value="closed">Đã đóng</option>
              <option value="cancelled">Đã huỷ</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            {isEdit ? "Cập nhật" : "Lưu"}
          </button>
        </form>
      </div>
    </div>
  );
}
