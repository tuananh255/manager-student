import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Eye, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

export default function ClassSectionAdmin() {
  const [classSections, setClassSections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState(null);
  const [students, setStudents] = useState([]);

  // 📌 Lấy danh sách học phần
  const fetchClassSections = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/classsections");
      setClassSections(res.data);
    } catch (err) {
      console.error("Error fetching class sections", err);
    } finally {
      setLoading(false);
    }
  };

  // 📌 Xem chi tiết học phần
  const viewDetail = async (classId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/enrollments/class/${classId}`);
      setStudents(res.data.data);
      setDetail(classId);
    } catch (err) {
      console.error("Error fetching class detail", err);
    }
  };

  useEffect(() => {
    fetchClassSections();
  }, []);
  console.log(students)
  return (
    <div className="p-6">
      <Card className="shadow-lg rounded-2xl">
        <CardContent>
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">📚 Quản lý học phần</h2>
            <Button onClick={fetchClassSections} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" /> Tải lại
            </Button>
          </div>

          {/* Table danh sách học phần */}
          {loading ? (
            <p>⏳ Đang tải dữ liệu...</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã lớp</TableHead>
                  <TableHead>Môn học</TableHead>
                  <TableHead>Giảng viên</TableHead>
                  <TableHead>Sĩ số</TableHead>
                  <TableHead>Hành động</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classSections.map((cls) => (
                  <TableRow key={cls._id}>
                    <TableCell>{cls.classCode}</TableCell>
                    <TableCell>{cls.courseId?.name}</TableCell>
                    <TableCell>{cls.teacherId?.fullName}</TableCell>
                    <TableCell>
                      {cls.currentStudents}/{cls.maxStudents}
                    </TableCell>
                    <TableCell>
                      <Link to={`/admin-dashboard/manager-enrollment/${cls._id}`}>
                        <Button size="sm">
                          <Eye className="mr-1 h-4 w-4" /> Chi tiết
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {/* Chi tiết */}
          {detail && (
            <div className="mt-6 p-4 border rounded-lg bg-gray-50">
              <h3 className="text-lg font-semibold mb-2">👨‍🎓 Sinh viên đã đăng ký</h3>
              {students.length === 0 ? (
                <p>⚠️ Chưa có sinh viên đăng ký.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Mã SV</TableHead>
                      <TableHead>Họ tên</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Trạng thái</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((en) => (
                      <TableRow key={en._id}>
                        <TableCell>{en.studentId?.studentCode}</TableCell>
                        <TableCell>{en.studentId?.fullName}</TableCell>
                        <TableCell>{en.studentId?.email}</TableCell>
                        <TableCell>{en.status}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
