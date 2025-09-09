import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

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
    navigate("/giang-vien-login"); // redirect mà không reload page
  };

  return (
    <header className="bg-gray-800 text-white shadow-sm">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-3">
        <Link to="/admin-dashboard">
          <img
            width={50}
            src="https://cdn.haitrieu.com/wp-content/uploads/2022/03/Logo-DH-Kien-Truc-Da-Nang-DAU-1024x1024.png"
            alt="Logo"
          />
        </Link>

        {user && (
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 px-3 py-1 rounded bg-white text-gray-800"
            >
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50"
                alt={user.username}
                className="w-6 h-6 rounded-full"
              />
              <span>{user.username}</span>
            </button>

            {open && (
              <ul className="absolute right-0 mt-2 w-40 bg-white text-gray-700 border rounded shadow">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Hồ sơ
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
