import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Meta from "../../components/Meta";
import toast from "react-hot-toast";

export default function LoginStudent() {
  const [form, setForm] = useState({
    usernameOrEmail: "",
    password: "",
  });

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form,
        { withCredentials: true }
      );

      const user = res.data.user;

      sessionStorage.setItem("user", JSON.stringify(user));

      if (user.role === "student") {
        window.location.href = "/sinh-vien-dashboard";
        toast.success("Đăng nhập thành công")
      } else {
        toast.error("Bạn không có quyền truy cập vào cổng sinh viên!");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Đăng nhập thất bại!");
    } finally {
      setLoading(false);
    }
  };

  // Nếu user đã đăng nhập thì redirect luôn
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.role === "student") {
        navigate("/student-dashboard", { replace: true });
      }
    }
  }, [navigate]);

  return (
    <div className="flex flex-col min-h-screen">
      <Meta
        title="Đăng nhập"
        description="Đăng nhập hệ thống cổng sinh viên"
      />

      {/* Header */}
      <header className="bg-[#cb0914] text-white py-3">
        <div className="container mx-auto flex justify-center items-center">
          <img
            width={70}
            height={70}
            className="mr-2"
            src="https://media.dau.edu.vn/Media/1_TH1057/Images/logo-dhktdn-150.png"
            alt="Logo"
          />
          <h4 className="text-[20px] font-bold">
            TRƯỜNG ĐẠI HỌC KIẾN TRÚC ĐÀ NẴNG
          </h4>
        </div>
      </header>

      {/* Nội dung */}
      <main className="flex-grow container mx-auto">
        <div className="flex h-[700px] w-full">
          <div className="w-full flex items-center justify-center">
            <img
              src="https://media.dau.edu.vn/Media/2_SVDAU/FolderFunc/202108/Images/img-2009jpg-20210829043636-e.jpg"
              alt="leftSideImage"
            />
          </div>
          <div className="w-full flex flex-col items-center justify-center">
            <form
              onSubmit={handleSubmit}
              className="md:w-96 w-80 flex flex-col items-center justify-center"
            >
              <h4 className="text-3xl text-gray-900 font-medium text-center">
                CỔNG THÔNG TIN SINH VIÊN
              </h4>
              <h5 className="text-2xl text-gray-500/90 mt-3">
                ĐĂNG NHẬP HỆ THỐNG
              </h5>

              <div className="flex mt-5 items-center w-full border border-gray-300/60 h-12 rounded-full pl-6">
                <input
                  type="text"
                  name="usernameOrEmail"
                  placeholder="Nhập mã số sinh viên hoặc email"
                  value={form.usernameOrEmail}
                  onChange={handleChange}
                  className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                  required
                />
              </div>

              <div className="flex mb-5 items-center mt-6 w-full border border-gray-300/60 h-12 rounded-full pl-6">
                <input
                  type="password"
                  name="password"
                  placeholder="Nhập mật khẩu"
                  value={form.password}
                  onChange={handleChange}
                  className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-8 w-full h-11 rounded-full text-white bg-[#ff5a00] hover:opacity-90 transition-opacity"
              >
                {loading ? "Đang xử lý..." : "ĐĂNG NHẬP"}
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#cb0914] text-center py-4 text-sm text-white">
        © {new Date().getFullYear()} Trường Đại Học Kiến Trúc Đà Nẵng
      </footer>
    </div>
  );
}
