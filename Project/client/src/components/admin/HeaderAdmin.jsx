import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function HeaderAdmin() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/giang-vien-login");
  };

  return (
    <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-md">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo + tên hệ thống */}
        <Link to="/admin-dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center bg-indigo-600 rounded-full shadow-md">
            <span className="text-lg font-bold">A</span>
          </div>
          <span className="font-bold text-xl tracking-wide">
            Admin Dashboard
          </span>
        </Link>

        {/* User */}
        {user && (
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition"
            >
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50"
                alt={user.username}
                className="w-7 h-7 rounded-full border border-gray-400"
              />
              <span className="font-medium">{user.username}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {open && (
              <ul className="absolute right-0 mt-2 w-44 bg-white text-gray-700 border rounded-lg shadow-lg overflow-hidden">
                <li className="py-2">
                  <Link onClick={() => setOpen(false)} to= "/admin-dashboard/profile" className="px-4 py-2 text-black hover:bg-gray-100 cursor-pointer" >
                    Hồ sơ
                  </Link>
                </li>
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={handleLogout}
                >
                  Đăng xuất
                </li>
              </ul>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
