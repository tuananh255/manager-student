import { Button } from "@/components/ui/button";

export default function TeacherTable({ teachers, onEdit, onDelete }) {
  return (
    <table className="w-full border border-gray-200 text-sm">
      <thead>
        <tr className="bg-gray-100">
          <th className="border px-3 py-2">Mã GV</th>
          <th className="border px-3 py-2">Họ tên</th>
          <th className="border px-3 py-2">Email</th>
          <th className="border px-3 py-2">Điện thoại</th>
          <th className="border px-3 py-2">Khoa</th>
          <th className="border px-3 py-2">Thao tác</th>
        </tr>
      </thead>
      <tbody>
        {teachers.map((t) => (
          <tr key={t._id} className="text-center">
            <td className="border px-3 py-2">{t.teacherCode}</td>
            <td className="border px-3 py-2">{t.fullName}</td>
            <td className="border px-3 py-2">{t.email}</td>
            <td className="border px-3 py-2">{t.phone}</td>
            <td className="border px-3 py-2">{t.facultyId?.name}</td>
            <td className="border px-3 py-2 space-x-2">
              <Button variant="secondary" size="sm" onClick={() => onEdit(t)}>
                Sửa
              </Button>
              <Button variant="destructive" size="sm" onClick={() => onDelete(t._id)}>
                Xoá
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
