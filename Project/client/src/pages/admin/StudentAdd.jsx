import { useNavigate } from "react-router-dom";
import axios from "axios";
import StudentForm from "../../components/admin/StudentForm";

export default function StudentAdd() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/students", data);
      navigate("/admin-dashboard/manager-student");
    } catch (err) {
      console.error(err);
      alert("Thêm sinh viên thất bại!");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">➕ Thêm sinh viên</h1>
      <StudentForm onSubmit={handleSubmit} />
    </div>
  );
}
