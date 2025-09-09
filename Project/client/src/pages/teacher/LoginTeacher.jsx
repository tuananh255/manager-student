import { useEffect, useState } from "react";
import axios from "axios";
import Meta from "../../components/Meta";
import { useNavigate } from "react-router-dom";

export default function Login() {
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
      if (user.role === "admin") {
        window.location.href = "/admin-dashboard";
      } else if (user.role === "teacher") {

        window.location.href = "/giang-vien-dashboard";
      }
    } catch (err) {
      alert(err.response?.data?.message || "Đăng nhập thất bại!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      // Nếu đã login thì redirect theo role
      if (user.role === "admin") {
        navigate("/admin-dashboard", { replace: true });
      } else if (user.role === "teacher") {
        navigate("/giang-vien-dashboard", { replace: true });
      }
    }
  }, [navigate]);


  return (
    <div
      className="relative w-screen h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://giangvien.dau.edu.vn/Content/login2/img/bg.jpg')",
      }}
    >
      <Meta title="Đăng nhập" description="Đăng nhập hệ thống" />

      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-10 w-full h-full">
        <div className="flex-shrink-0">
          <img
            src="https://giangvien.dau.edu.vn/Content/login2/img/slide1.png"
            alt="slide"
            className="max-w-[300px] md:max-w-[400px]"
          />
        </div>

        {/* Form đăng nhập */}
        <div className="bg-white/90 p-8 rounded-2xl shadow-lg">
          <form
            onSubmit={handleSubmit}
            className="md:w-96 w-80 flex flex-col items-center justify-center"
          >
            <h5 className="text-xl md:text-2xl text-gray-500/90 mt-3 text-center">
              ĐĂNG NHẬP HỆ THỐNG
            </h5>

            <div className="flex mt-5 items-center w-full border border-gray-300/60 h-12 rounded-full pl-6">
              <input
                type="text"
                name="usernameOrEmail"
                placeholder="Nhập tên đăng nhập hoặc email"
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
              className="mt-8 w-full h-11 rounded-full text-white bg-[#0055b1] hover:opacity-90 transition-opacity"
            >
              {loading ? "Đang xử lý..." : "ĐĂNG NHẬP"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
