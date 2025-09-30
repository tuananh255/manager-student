import { useState, useEffect } from "react";
import axios from "axios";

export default function StudentForm({ initialData = {}, onSubmit }) {
    const [formData, setFormData] = useState({
    username: "",
    password: "",
    studentCode: "",
    fullName: "",
    dob: "",
    gender: "male",
    address: "",
    className: "",
    courseYear: "",
    majorId: "",
    facultyId: "",
    phone: "",
    email: "",
    avatarUrl: "",
  });

  const [faculties, setFaculties] = useState([]);
  const [majors, setMajors] = useState([]);

  // Load danh sách Khoa
  useEffect(() => {
    axios.get("http://localhost:5000/api/faculties").then((res) => setFaculties(res.data));
  }, []);

  // Load danh sách Ngành khi chọn Khoa
  useEffect(() => {
    if (formData.facultyId) {
      axios
        .get(`http://localhost:5000/api/majors?facultyId=${formData.facultyId}`)
        .then((res) => setMajors(res.data));
    } else {
      setMajors([]);
      setFormData((prev) => ({ ...prev, majorId: "" }));
    }
  }, [formData.facultyId]);

  // Khi initialData thay đổi (Edit), set giá trị
  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        username: initialData.userId?.username || "",
        password: "", // Không load mật khẩu (ẩn khi edit)
        studentCode: initialData.studentCode || "",
        fullName: initialData.fullName || "",
        dob: initialData.dob ? initialData.dob.split("T")[0] : "",
        gender: initialData.gender || "male",
        address: initialData.address || "",
        className: initialData.className || "",
        courseYear: initialData.courseYear || "",
        facultyId: initialData.facultyId?._id || "",
        majorId: initialData.majorId?._id || "",
        phone: initialData.phone || "",
        email: initialData.email || "",
        avatarUrl: initialData.avatarUrl || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 mx-auto max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
         {/* 🔐 Tài khoản */}
        <div>
          <label className="block mb-1">Tên đăng nhập</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        {/* 🔐 Mật khẩu: luôn hiển thị (thêm + update) */}
        <div>
          <label className="block mb-1">Mật khẩu</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder={initialData?._id ? "Để trống nếu không đổi mật khẩu" : ""}
            required={!initialData?._id} // bắt buộc khi thêm mới, không bắt buộc khi update
          />
        </div>

        <div>
          <label className="block mb-1">Mã SV</label>
          <input
            type="text"
            name="studentCode"
            value={formData.studentCode}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block mb-1">Họ và tên</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block mb-1">Ngày sinh</label>
          <input
            type="date"
            name="dob"
            value={formData.dob?.split("T")[0] || ""}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>
        <div>
          <label className="block mb-1">Giới tính</label>
          <select name="gender" value={formData.gender} onChange={handleChange} className="w-full border p-2 rounded">
            <option value="male">Nam</option>
            <option value="female">Nữ</option>
            <option value="other">Khác</option>
          </select>
        </div>

        <div>
          <label className="block mb-1">Khoa</label>
          <select name="facultyId" value={formData.facultyId} onChange={handleChange} className="w-full border p-2 rounded">
            <option value="">-- Chọn khoa --</option>
            {faculties.map((f) => (
              <option key={f._id} value={f._id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block mb-1">Ngành</label>
          <select name="majorId" value={formData.majorId} onChange={handleChange} className="w-full border p-2 rounded">
            <option value="">-- Chọn ngành --</option>
            {majors.map((m) => (
              <option key={m._id} value={m._id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Lớp</label>
          <input type="text" name="className" value={formData.className} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block mb-1">Khóa học</label>
          <input type="number" name="courseYear" value={formData.courseYear} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block mb-1">SĐT</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>
        <div className="md:col-span-2">
          <label className="block mb-1">Địa chỉ</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>
        <div className="md:col-span-2">
          <label className="block mb-1">Avatar URL</label>
          <input type="text" name="avatarUrl" value={formData.avatarUrl} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>
      </div>

      <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">
        {initialData?._id ? "Cập nhật" : "Thêm mới"}
      </button>
    </form>
  );
}
