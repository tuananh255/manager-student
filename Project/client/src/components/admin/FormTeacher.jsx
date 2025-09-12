import { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  BookOpen,
  GraduationCap,
  Image,
  Layers,
  Book,
  School,
} from "lucide-react";

export default function TeacherForm({ initialData = {}, onSubmit }) {
  const [formData, setFormData] = useState({
    teacherCode: "",
    fullName: "",
    dob: "",
    gender: "male",
    phone: "",
    email: "",
    degree: "",
    facultyId: "",
    majorIds: [],
    subjectIds: [],
    address: "",
    avatarUrl: "",
    ...initialData,
  });

  const [faculties, setFaculties] = useState([]);
  const [majors, setMajors] = useState([]);
  const [subjects, setSubjects] = useState([]);

  // giả lập gọi API (sau này thay bằng fetch từ backend)
  useEffect(() => {
    setFaculties([
      { _id: "f1", name: "CNTT" },
      { _id: "f2", name: "Kinh tế" },
    ]);
    setMajors([
      { _id: "m1", name: "Khoa học máy tính" },
      { _id: "m2", name: "Hệ thống thông tin" },
    ]);
    setSubjects([
      { _id: "s1", name: "Lập trình Web" },
      { _id: "s2", name: "Cơ sở dữ liệu" },
      { _id: "s3", name: "Trí tuệ nhân tạo" },
    ]);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelect = (name, options) => {
    const values = Array.from(options)
      .filter((o) => o.selected)
      .map((o) => o.value);
    setFormData((prev) => ({ ...prev, [name]: values }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="mx-auto my-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200"
      >
        <h2 className="text-3xl font-bold mb-6 text-indigo-700 flex items-center gap-2">
          <GraduationCap className="w-8 h-8" />
          {initialData?._id ? "Cập nhật giảng viên" : "Thêm giảng viên"}
        </h2>

        {/* Thông tin cá nhân */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 border-l-4 border-indigo-600 pl-2 mb-4">
            Thông tin cá nhân
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-600 mb-1">Mã GV</label>
              <div className="flex items-center border rounded-lg p-2">
                <User className="text-gray-400 mr-2 w-5 h-5" />
                <input
                  type="text"
                  name="teacherCode"
                  value={formData.teacherCode}
                  onChange={handleChange}
                  className="flex-1 outline-none"
                  placeholder="VD: GV001"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Họ và tên</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Ngày sinh</label>
              <div className="flex items-center border rounded-lg p-2">
                <Calendar className="text-gray-400 mr-2 w-5 h-5" />
                <input
                  type="date"
                  name="dob"
                  value={formData.dob?.split("T")[0] || ""}
                  onChange={handleChange}
                  className="flex-1 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Giới tính</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
                <option value="other">Khác</option>
              </select>
            </div>
          </div>
        </section>

        {/* Thông tin nghề nghiệp */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 border-l-4 border-indigo-600 pl-2 mb-4">
            Thông tin nghề nghiệp
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-600 mb-1">Học vị</label>
              <div className="flex items-center border rounded-lg p-2">
                <BookOpen className="text-gray-400 mr-2 w-5 h-5" />
                <input
                  type="text"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  placeholder="VD: Thạc sĩ"
                  className="flex-1 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Khoa</label>
              <select
                name="facultyId"
                value={formData.facultyId}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">-- Chọn khoa --</option>
                {faculties.map((f) => (
                  <option key={f._id} value={f._id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Ngành</label>
              <select
                multiple
                name="majorIds"
                value={formData.majorIds}
                onChange={(e) => handleMultiSelect("majorIds", e.target.options)}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
              >
                {majors.map((m) => (
                  <option key={m._id} value={m._id}>
                    {m.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-400 mt-1">
                Giữ Ctrl (Windows) hoặc Cmd (Mac) để chọn nhiều ngành
              </p>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Môn giảng dạy</label>
              <select
                multiple
                name="subjectIds"
                value={formData.subjectIds}
                onChange={(e) => handleMultiSelect("subjectIds", e.target.options)}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
              >
                {subjects.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-400 mt-1">
                Giữ Ctrl (Windows) hoặc Cmd (Mac) để chọn nhiều môn
              </p>
            </div>
          </div>
        </section>

        {/* Liên hệ */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 border-l-4 border-indigo-600 pl-2 mb-4">
            Thông tin liên hệ
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-600 mb-1">SĐT</label>
              <div className="flex items-center border rounded-lg p-2">
                <Phone className="text-gray-400 mr-2 w-5 h-5" />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="flex-1 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Email</label>
              <div className="flex items-center border rounded-lg p-2">
                <Mail className="text-gray-400 mr-2 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="flex-1 outline-none"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-600 mb-1">Địa chỉ</label>
              <div className="flex items-center border rounded-lg p-2">
                <MapPin className="text-gray-400 mr-2 w-5 h-5" />
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="flex-1 outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Avatar */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 border-l-4 border-indigo-600 pl-2 mb-4">
            Ảnh đại diện
          </h3>
          <div>
            <div className="flex items-center border rounded-lg p-2">
              <Image className="text-gray-400 mr-2 w-5 h-5" />
              <input
                type="text"
                name="avatarUrl"
                value={formData.avatarUrl}
                onChange={handleChange}
                placeholder="https://example.com/avatar.jpg"
                className="flex-1 outline-none"
              />
            </div>
            {formData.avatarUrl && (
              <img
                src={formData.avatarUrl}
                alt="Preview"
                className="mt-3 h-24 w-24 rounded-full object-cover border"
              />
            )}
          </div>
        </section>

        {/* Button */}
        <div className="flex justify-end gap-3">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
          >
            {initialData?._id ? "Cập nhật" : "Thêm mới"}
          </button>
        </div>
      </form>
    </div>
  );
}
