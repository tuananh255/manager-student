import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CourseTable({ courses, handleEdit, handleDelete }) {
  return (
    <Card>
      <CardHeader><CardTitle>Danh sách môn học</CardTitle></CardHeader>
      <CardContent>
        <table className="w-full border border-gray-200 text-sm text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2">Mã môn</th>
              <th className="border px-3 py-2">Tên môn</th>
              <th className="border px-3 py-2">Tín chỉ</th>
              <th className="border px-3 py-2">Ngành</th>
              <th className="border px-3 py-2">Khoa</th>
              <th className="border px-3 py-2">Giảng viên</th>
              <th className="border px-3 py-2">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(c => (
              <tr key={c._id}>
                <td className="border px-3 py-2">{c.code}</td>
                <td className="border px-3 py-2">{c.name}</td>
                <td className="border px-3 py-2">{c.credit}</td>
                <td className="border px-3 py-2">{c.majorId?.name}</td>
                <td className="border px-3 py-2">{c.majorId?.facultyId?.name}</td>
                <td className="border px-3 py-2">{c.teacherIds?.map(t => t.fullName).join(", ")}</td>
                <td className="border px-3 py-2 space-x-2">
                  <Button variant="secondary" size="sm" onClick={() => handleEdit(c)}>Sửa</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(c._id)}>Xoá</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
