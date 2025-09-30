import { useState, useEffect } from "react";
import axios from "axios";
import Meta from "../../components/Meta";

export default function InfoAllStudent() {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const storedProfile = sessionStorage.getItem("user");
    if (!storedProfile) return;

    const data = JSON.parse(storedProfile);
    const studentId = data._id || data.id;

    if (!studentId) return;

    const fetchStudent = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/students/by-user/${studentId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`, // nếu backend cần auth
            },
          }
        );
        setStudent(res.data.data);
      } catch (err) {
        console.error("Error fetching student info:", err);
      }
    };

    fetchStudent();
  }, []);
  if (!student) return <p>Đang tải thông tin sinh viên...</p>;

  return (
    <div className="p-6 space-y-6 text-black">
      <Meta
        title="Thông tin chung sinh viên"
        description="Thông tin chung sinh viên"
      />

      {/* Box 1 - Thông tin học vấn */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Thông tin học vấn</h2>
        <div className="flex gap-6">
          <img
            src={student.avatarUrl || "https://tse2.mm.bing.net/th?id=OIF.QvsTk5g6jP9wjsRNDk%2fhfA&pid=Api&P=0&h=220"}
            alt="avatar"
            className="w-28 h-28 rounded-full border"
          />
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            <p><strong>MSSV:</strong> {student.studentCode}</p>
            <p><strong>Họ tên:</strong> {student.fullName}</p>
            <p><strong>Giới tính:</strong> {student.gender}</p>
            <p><strong>Ngày sinh:</strong> {new Date(student.dob).toLocaleDateString()}</p>
            <p><strong>Nơi sinh:</strong> {student.address}</p>
            <p><strong>Lớp học:</strong> {student.className}</p>
            <p><strong>Khoá học:</strong> {student.courseYear} - {student.courseYear + 4}</p>
            <p><strong>Ngành:</strong> {student.majorId?.name}</p>
          </div>
        </div>
      </div>

      {/* Box 2 - Thông tin cá nhân */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Thông tin cá nhân</h2>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
          <p><strong>Số điện thoại:</strong> {student.phone}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Địa chỉ:</strong> {student.address}</p>
        </div>
      </div>

      {/* Box 3 - Thông tin tài khoản */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Thông tin tài khoản</h2>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
          <p><strong>Username:</strong> {student.userId?.username}</p>
          <p><strong>Email:</strong> {student.userId?.email}</p>
          <p><strong>Phone:</strong> {student.userId?.phone}</p>
        </div>
      </div>
    </div>
  );
}
