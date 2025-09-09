import Meta from "../../components/Meta";

export default function InfoAllStudent() {
  return (
    <div className="p-6 space-y-6 text-black">
      <Meta
        title="Thông tin chung sinh viên"
        description="Thông tin chung sinh viên"
      />

      {/* Box 1 - Thông tin học vấn */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Thông tin học vấn</h2>
        <div className="flex gap-6">
          <img
            src="https://tse2.mm.bing.net/th?id=OIF.QvsTk5g6jP9wjsRNDk%2fhfA&pid=Api&P=0&h=220"
            alt="avatar"
            className="w-28 h-28 rounded-full border"
          />
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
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

      {/* Box 2 - Thông tin cá nhân */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Thông tin cá nhân</h2>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
          <p><strong>Ngày sinh:</strong> 01/01/2000</p>
          <p><strong>Số CCCD:</strong> 123456789012</p>
          <p><strong>Dân tộc:</strong> Kinh</p>
          <p><strong>Tôn giáo:</strong> Không</p>
          <p><strong>Số điện thoại:</strong> 0901234567</p>
          <p><strong>Email:</strong> nguyenvana@example.com</p>
          <p><strong>Địa chỉ:</strong> 123 Lê Lợi, Đà Nẵng</p>
          <p><strong>Hộ khẩu thường trú:</strong> Quảng Nam</p>
        </div>
      </div>

      {/* Box 3 - Quan hệ gia đình */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Quan hệ gia đình</h2>
        <table className="w-full text-sm border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Họ tên</th>
              <th className="border p-2">Năm sinh</th>
              <th className="border p-2">Số điện thoại</th>
              <th className="border p-2">Quan hệ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Nguyễn Văn B</td>
              <td className="border p-2">1975</td>
              <td className="border p-2">0908765432</td>
              <td className="border p-2">Bố</td>
            </tr>
            <tr>
              <td className="border p-2">Trần Thị C</td>
              <td className="border p-2">1978</td>
              <td className="border p-2">0912345678</td>
              <td className="border p-2">Mẹ</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
