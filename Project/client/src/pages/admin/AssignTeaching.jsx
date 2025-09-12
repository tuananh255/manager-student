import { useState } from "react";

export default function AssignTeaching({ teacher, onClose }) {
  const [course, setCourse] = useState("");
  const [classSection, setClassSection] = useState("");

  const handleAssign = () => {
    console.log("Phân công:", teacher?.fullName, course, classSection);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-1/3">
        <h3 className="text-lg font-bold mb-4">
          Phân công giảng dạy - {teacher?.fullName}
        </h3>
        <div className="mb-3">
          <label className="block mb-1">Môn học</label>
          <select
            className="border p-2 w-full rounded"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">-- Chọn môn --</option>
            <option value="WEB101">Lập trình Web</option>
            <option value="DB101">Cơ sở dữ liệu</option>
            <option value="AI101">Trí tuệ nhân tạo</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="block mb-1">Lớp học phần</label>
          <select
            className="border p-2 w-full rounded"
            value={classSection}
            onChange={(e) => setClassSection(e.target.value)}
          >
            <option value="">-- Chọn lớp --</option>
            <option value="WEB101-01">WEB101-01</option>
            <option value="DB101-01">DB101-01</option>
            <option value="AI101-02">AI101-02</option>
          </select>
        </div>
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Hủy
          </button>
          <button
            onClick={handleAssign}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
}
