import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ClassSectionDetail() {
  const { id } = useParams();
  const [classSection, setClassSection] = useState(null);
  const [students, setStudents] = useState([]);

  const fetchDetail = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/classSections/detail/${id}`);
      setClassSection(res.data.classSection);
      setStudents(res.data.students);
    } catch (err) {
      console.error("❌ Error fetching classSection detail:", err);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  if (!classSection) return <p>Đang tải chi tiết lớp học phần...</p>;

  return (
    <div className="p-6">
      <Card className="shadow-md rounded-2xl mb-4">
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Chi tiết lớp học phần</h2>
            <Link to="/admin-dashboard/manager-enrollment">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" /> Quay lại
              </Button>
            </Link>
          </div>

          <p><strong>Mã lớp:</strong> {classSection.classCode}</p>
          <p><strong>Môn học:</strong> {classSection.courseId?.name}</p>
          <p><strong>Giảng viên:</strong> {classSection.teacherId?.fullName}</p>
          <p><strong>Sĩ số:</strong> {classSection.currentStudents}/{classSection.maxStudents}</p>
          <p><strong>Trạng thái:</strong> {classSection.status}</p>
        </CardContent>
      </Card>

      <Card className="shadow-md rounded-2xl">
        <CardContent>
          <h3 className="text-lg font-semibold mb-2">Danh sách sinh viên đã đăng ký</h3>
          {students.length === 0 ? (
            <p>Chưa có sinh viên nào đăng ký</p>
          ) : (
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Mã SV</th>
                  <th className="p-2 border">Họ tên</th>
                  <th className="p-2 border">Email</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id} className="hover:bg-gray-50">
                    <td className="p-2 border">{s.studentCode}</td>
                    <td className="p-2 border">{s.fullName}</td>
                    <td className="p-2 border">{s.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
