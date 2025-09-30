import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import StudentForm from "../../components/admin/StudentForm";
import toast from "react-hot-toast";

export default function StudentEdit() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/students/${id}`).then((res) => setStudent(res.data.data));
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:5000/api/students/${id}`, data);
      navigate("/admin-dashboard/manager-student");
      toast.success("Cập nhật sinh viên thành công !")
    } catch (err) {
      console.error(err);
      toast.success("Cập nhật sinh viên thất bại!");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">✏️ Cập nhật sinh viên</h1>
      {student ? <StudentForm initialData={student} onSubmit={handleSubmit} /> : <p>Đang tải dữ liệu...</p>}
    </div>
  );
}
