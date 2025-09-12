import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import StudentForm from "../../components/admin/StudentForm";

export default function StudentEdit() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/students/${id}`).then((res) => {
      setStudent(res.data);
    });
  }, [id]);

  const handleSubmit = async (data) => {
    await axios.put(`http://localhost:5000/api/students/${id}`, data);
    navigate("/admin/students");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">✏️ Cập nhật sinh viên</h1>
      {student ? (
        <StudentForm initialData={student} onSubmit={handleSubmit} />
      ) : (
        <p>Đang tải dữ liệu...</p>
      )}
    </div>
  );
}
