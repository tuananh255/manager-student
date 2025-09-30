import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

export default function RegisterClassSection() {
  const [classSections, setClassSections] = useState([]);
  const [enrollments, setEnrollments] = useState([]); // danh sách classId đã đăng ký
  const [loading, setLoading] = useState(false);
  const [studentId, setStudentId] = useState("");

  // Lấy thông tin sinh viên từ sessionStorage
  useEffect(() => {
    const storedProfile = sessionStorage.getItem("user");
    if (storedProfile) {
      const data = JSON.parse(storedProfile);
      setStudentId(data._id || data.id || "");
    }
  }, []);

  // Load classSections & enrollments
  useEffect(() => {
    if (!studentId) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        // 1. Lấy tất cả classSections
        const classRes = await axios.get(
          `http://localhost:5000/api/classsections/for-student?studentId=${studentId}`
        );
        const classes = classRes.data;

        // 2. Lấy danh sách đăng ký của sinh viên
        const enrollRes = await axios.get(
          `http://localhost:5000/api/enrollments/student/${studentId}`
        );
        const enrolledIds = (enrollRes.data.data || []).map(e => String(e.classId._id));

        // 3. Gắn trạng thái isEnrolled cho mỗi lớp
        const combined = classes.map(cls => ({
          ...cls,
          isEnrolled: enrolledIds.includes(String(cls._id)),
        }));

        setClassSections(combined);
        setEnrollments(enrolledIds);
      } catch (err) {
        console.error("Error fetching data", err);
        toast.error("Lấy dữ liệu thất bại");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [studentId]);

  // Đăng ký lớp
  const handleEnroll = async (classId) => {
    try {
      await axios.post("http://localhost:5000/api/enrollments/enroll", {
        studentId,
        classId,
      });
      setEnrollments(prev => [...prev, String(classId)]);
      setClassSections(prev =>
        prev.map(cls =>
          cls._id === classId ? { ...cls, isEnrolled: true } : cls
        )
      );
      toast.success("Đăng ký lớp học phần thành công");
    } catch (err) {
      console.error("Error enrolling", err);
      toast.error(err.response?.data?.message || "Đăng ký thất bại");
    }
  };

  // Hủy đăng ký lớp
  const handleDrop = async (classId) => {
    if (!window.confirm("Bạn có chắc muốn hủy lớp này?")) return;
    try {
      await axios.post("http://localhost:5000/api/enrollments/drop", {
        studentId,
        classId,
      });
      setEnrollments(prev => prev.filter(id => id !== String(classId)));
      setClassSections(prev =>
        prev.map(cls =>
          cls._id === classId ? { ...cls, isEnrolled: false } : cls
        )
      );
      toast.success("Hủy đăng ký lớp học phần thành công");
    } catch (err) {
      console.error("Error dropping class", err);
      toast.error("Hủy đăng ký thất bại");
    }
  };

  return (
    <div className="p-6">
      <Card className="shadow-md rounded-2xl">
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Đăng ký học phần</h2>
            <Button
              onClick={() => {
                if (studentId) {
                  setLoading(true);
                  axios
                    .get(
                      `http://localhost:5000/api/classsections/for-student?studentId=${studentId}`
                    )
                    .then(res => {
                      const classes = res.data;
                      // cập nhật trạng thái isEnrolled dựa trên enrollments hiện tại
                      const combined = classes.map(cls => ({
                        ...cls,
                        isEnrolled: enrollments.includes(String(cls._id)),
                      }));
                      setClassSections(combined);
                    })
                    .catch(err => {
                      console.error("Error fetching class sections", err);
                      toast.error("Lấy danh sách thất bại");
                    })
                    .finally(() => setLoading(false));
                }
              }}
              variant="outline"
            >
              <RefreshCw className="mr-2 h-4 w-4" /> Tải lại
            </Button>
          </div>

          {loading ? (
            <p>Đang tải dữ liệu...</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 border">Mã lớp</th>
                  <th className="p-2 border">Học kỳ</th>
                  <th className="p-2 border">Năm</th>
                  <th className="p-2 border">Sĩ số</th>
                  <th className="p-2 border">Trạng thái</th>
                  <th className="p-2 border">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {classSections.map(cls => (
                  <tr key={cls._id} className="text-center">
                    <td className="border p-2">{cls.classCode}</td>
                    <td className="border p-2">{cls.semesterId?.name}</td>
                    <td className="border p-2">{cls.semesterId?.year}</td>
                    <td className="border p-2">{cls.currentStudents}/{cls.maxStudents}</td>
                    <td className="border p-2">{cls.status}</td>
                    <td className="border p-2">
                      {cls.isEnrolled ? (
                        <div className="flex flex-col gap-1 items-center">
                          <span className="text-green-600 font-medium">✅ Đã đăng ký</span>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDrop(cls._id)}
                          >
                            <X className="mr-1 h-4 w-4" /> Hủy
                          </Button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleEnroll(cls._id)}
                          disabled={cls.status !== "open"}
                        >
                          <Check className="mr-1 h-4 w-4" /> Đăng ký
                        </Button>
                      )}
                    </td>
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
