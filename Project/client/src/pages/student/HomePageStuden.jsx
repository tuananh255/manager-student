import { Link, useLocation } from "react-router-dom";
import {
  BarChart,
  Calendar,
  Clock,
  FileText,
  Search,
  CreditCard,
  FileSpreadsheet,
  Receipt,
} from "lucide-react";
import Meta from "../../components/Meta";

export default function HomePageStuden() {
  const location = useLocation();

  const tabs = [
    { path: "/sinh-vien-dashboard/ket-qua-hoc-tap", label: "Kết quả học tập", icon: <BarChart size={16} /> },
    { path: "/sinh-vien-dashboard/lich-theo-tuan", label: "Lịch theo tuần", icon: <Calendar size={16} /> },
    { path: "/sinh-vien-dashboard/lich-thi-theo-tuan", label: "Lịch thi", icon: <Clock size={16} /> },
    { path: "/sinh-vien-dashboard/de-xuat-bieu-mau", label: "Đề xuất biểu mẫu", icon: <FileText size={16} /> },
    { path: "/sinh-vien-dashboard/tra-cuu-cong-no", label: "Tra cứu công nợ", icon: <Search size={16} /> },
    { path: "/sinh-vien-dashboard/thanh-toan-truc-tiep", label: "Thanh toán trực tiếp", icon: <CreditCard size={16} /> },
    { path: "/sinh-vien-dashboard/phieu-thu-tong-hop", label: "Phiếu thu tổng hợp", icon: <FileSpreadsheet size={16} /> },
    { path: "/sinh-vien-dashboard/phieu-thu-truc-tiep", label: "Phiếu thu trực tiếp", icon: <Receipt size={16} /> },
  ];

  return (
    <div className="p-6 space-y-6 text-black">
      <Meta title='DashBoard sinh viên' description='DashBoard sinh viên'/>
      {/* Phần trên: Thông tin + Lịch học/thi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Thông tin sinh viên */}
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-4">Thông tin sinh viên</h2>
          <div className="flex gap-4">
            <img
              src="https://tse2.mm.bing.net/th?id=OIF.QvsTk5g6jP9wjsRNDk%2fhfA&pid=Api&P=0&h=220"
              alt="avatar"
              className="w-24 h-24 rounded-full border"
            />
            <div className="space-y-1 text-sm">
              <p><strong>MSSV:</strong> 123456</p>
              <p><strong>Họ tên:</strong> Nguyễn Văn A</p>
              <p><strong>Giới tính:</strong> Nam</p>
              <p><strong>Ngày sinh:</strong> 01/01/2000</p>
              <p><strong>Nơi sinh:</strong> Đà Nẵng</p>
              <p><strong>Lớp học:</strong> CNTT01</p>
              <p><strong>Khoá học:</strong> 2020 - 2024</p>
              <p><strong>Ngành:</strong> Công nghệ thông tin</p>
            </div>
          </div>
        </div>

        {/* Lịch học và lịch thi */}
        <div className="space-y-4">
          {/* Lịch học */}
          <Link
            to="/sinh-vien-dashboard/lich-theo-tuan"
            className="block bg-white shadow rounded-xl p-4 hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold mb-2 !text-indigo-600">Lịch học trong tuần</h2>
            <ul className="list-disc list-inside text-sm text-gray-700">
              <li>Thứ 4: Toán rời rạc (8h - 10h, Phòng A1)</li>
              <li>Thứ 6: Hệ điều hành (13h - 15h, Phòng B2)</li>
            </ul>
          </Link>

          {/* Lịch thi */}
          <Link
            to="/sinh-vien-dashboard/lich-thi-theo-tuan"
            className="block bg-yellow-50 shadow rounded-xl p-4 hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold mb-2 !text-yellow-700">Lịch thi trong tuần</h2>
            <ul className="list-disc list-inside text-sm text-gray-700">
              <li>Thứ 4: Toán rời rạc (8h - 10h, Phòng A1)</li>
              <li>Thứ 6: Hệ điều hành (13h - 15h, Phòng B2)</li>
            </ul>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white shadow rounded-xl p-4">
        <div className="flex flex-wrap border-b gap-2">
          {tabs.map((tab) => (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex items-center text-black gap-2 rounded-3xl px-4 py-5 border text-sm font-medium  transition ${
                location.pathname === tab.path
                  ? "border-indigo-500 text-indigo-600"
                  : "hover:!text-white hover:!bg-[#c41313]"
              }`}
            >
              {tab.icon}
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Kết quả học tập (hiển thị mặc định khi chưa chọn tab khác) */}
      {location.pathname === "/sinh-vien-dashboard" && (
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-4">Kết quả học tập</h2>
          <table className="w-full text-sm text-left border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Môn học</th>
                <th className="p-2 border">Số tín chỉ</th>
                <th className="p-2 border">Điểm</th>
                <th className="p-2 border">Xếp loại</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border">Lập trình Web</td>
                <td className="p-2 border">3</td>
                <td className="p-2 border">8.5</td>
                <td className="p-2 border">Giỏi</td>
              </tr>
              <tr>
                <td className="p-2 border">Cơ sở dữ liệu</td>
                <td className="p-2 border">3</td>
                <td className="p-2 border">7.0</td>
                <td className="p-2 border">Khá</td>
              </tr>
              <tr>
                <td className="p-2 border">Mạng máy tính</td>
                <td className="p-2 border">3</td>
                <td className="p-2 border">6.0</td>
                <td className="p-2 border">Trung bình</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
