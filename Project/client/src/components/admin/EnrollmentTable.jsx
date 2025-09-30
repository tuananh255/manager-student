import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export default function EnrollmentTable({ enrollments, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border rounded-lg shadow-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border">MSSV</th>
            <th className="px-4 py-2 border">Sinh viên</th>
            <th className="px-4 py-2 border">Mã lớp</th>
            <th className="px-4 py-2 border">Môn học</th>
            <th className="px-4 py-2 border">Giảng viên</th>
            <th className="px-4 py-2 border">Trạng thái</th>
            <th className="px-4 py-2 border">Ngày đăng ký</th>
            <th className="px-4 py-2 border">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center py-4">Không có dữ liệu</td>
            </tr>
          ) : (
            enrollments.map((e) => (
              <tr key={e._id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{e.studentId?.studentCode}</td>
                <td className="px-4 py-2 border">{e.studentId?.fullName}</td>
                <td className="px-4 py-2 border">{e.classId?.classCode}</td>
                <td className="px-4 py-2 border">{e.classId?.courseId?.name}</td>
                <td className="px-4 py-2 border">{e.classId?.teacherId?.fullName}</td>
                <td className="px-4 py-2 border">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      e.status === "enrolled"
                        ? "bg-green-100 text-green-700"
                        : e.status === "dropped"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {e.status}
                  </span>
                </td>
                <td className="px-4 py-2 border">
                  {new Date(e.enrolledAt).toLocaleDateString("vi-VN")}
                </td>
                <td className="px-4 py-2 border text-center">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(e._id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
