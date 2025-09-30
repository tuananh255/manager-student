import { useNavigate } from "react-router-dom";
import axios from "axios";
import StudentForm from "../../components/admin/StudentForm";
import toast from "react-hot-toast";

export default function StudentAdd() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/students", data);
      navigate("/admin-dashboard/manager-student");
      toast.success("Thêm sinh viên thành công !")
    } catch (err) {
      console.error(err);
      toast.success("Thêm sinh viên thất bại!");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">➕ Thêm sinh viên</h1>
      <StudentForm onSubmit={handleSubmit} />
    </div>
  );
}
