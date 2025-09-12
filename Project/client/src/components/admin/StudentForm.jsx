import { useState, useEffect } from "react";

export default function StudentForm({ initialData = {}, onSubmit }) {
  const [formData, setFormData] = useState({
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
    ...initialData,
  });

useEffect(() => {
  if (initialData && Object.keys(initialData).length > 0) {
    setFormData((prev) => ({ ...prev, ...initialData }));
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
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 mx-auto"
    >
      <h2 className="text-2xl font-bold mb-6 text-indigo-600">
        {initialData?._id ? "Cập nhật sinh viên" : "Thêm sinh viên"}
      </h2>

      {/* Thông tin cá nhân */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Mã SV</label>
          <input
            type="text"
            name="studentCode"
            value={formData.studentCode}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Họ và tên</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Ngày sinh</label>
          <input
            type="date"
            name="dob"
            value={formData.dob?.split("T")[0] || ""}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Giới tính</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          >
            <option value="male">Nam</option>
            <option value="female">Nữ</option>
            <option value="other">Khác</option>
          </select>
        </div>
      </div>

      {/* Thông tin học tập */}
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Thông tin học tập</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Lớp</label>
          <input
            type="text"
            name="className"
            value={formData.className}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Khóa học</label>
          <input
            type="text"
            name="courseYear"
            value={formData.courseYear}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Ngành</label>
          <input
            type="text"
            name="majorId"
            value={formData.majorId}
            onChange={handleChange}
            placeholder="ID ngành học"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Khoa</label>
          <input
            type="text"
            name="facultyId"
            value={formData.facultyId}
            onChange={handleChange}
            placeholder="ID khoa"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>

      {/* Liên hệ */}
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Liên hệ</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1">SĐT</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-gray-700 font-medium mb-1">Địa chỉ</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>

      {/* Avatar */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-1">Ảnh đại diện (URL)</label>
        <input
          type="text"
          name="avatarUrl"
          value={formData.avatarUrl}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Button */}
      <div className="flex justify-end gap-3">
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {initialData?._id ? "Cập nhật" : "Thêm mới"}
        </button>
      </div>
    </form>
  );
}
