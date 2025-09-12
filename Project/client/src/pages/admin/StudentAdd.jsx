import axios from "axios";
import { useNavigate } from "react-router-dom";
import StudentForm from "../../components/admin/StudentForm";


export default function StudentAdd() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await axios.post("http://localhost:5000/api/students", data);
    navigate("/admin/students"); // quay lại danh sách
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">➕ Thêm sinh viên</h1>
      <StudentForm onSubmit={handleSubmit} />
    </div>
  );
}
