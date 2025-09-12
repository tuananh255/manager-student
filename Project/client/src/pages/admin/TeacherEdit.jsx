import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import FormTeacher from "../../components/admin/FormTeacher";

export default function TeacherEdit() {
  const { id } = useParams();
  const [teacher, setTeacher] = useState(null);

  useEffect(() => {
    // Giả lập lấy data theo id
    setTeacher({
      id,
      teacherCode: "GV001",
      fullName: "Nguyễn Văn A",
      email: "a@uni.edu",
      degree: "Thạc sĩ",
      faculty: "CNTT",
    });
  }, [id]);

  if (!teacher) return <p>Đang tải...</p>;

  return (
    <div className="p-6">
      {/* <h2 className="text-xl font-bold mb-4">Cập nhật giảng viên</h2> */}
      <FormTeacher initialData={teacher} />
    </div>
  );
}
