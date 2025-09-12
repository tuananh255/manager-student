import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";

export default function HeaderAdmin() {
  const [user, setUser] = useState(null);
  const [userOpen, setUserOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/giang-vien-login");
  };


  const UserDropdown = ({ isMobile }) => (
    <div className={`relative ${isMobile ? "w-full mt-2" : "w-48"}`}>
      <button
        type="button"
        onClick={() => setUserOpen(!userOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition w-full"
      >
        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50"
          alt={user?.username}
          className="w-7 h-7 rounded-full border border-gray-400"
        />
        <span className="font-medium">{user?.username}</span>
        <FiChevronDown
          className={`w-4 h-4 transition-transform ${userOpen ? "rotate-180" : ""}`}
        />
      </button>

      {userOpen && (
        <ul className="absolute right-0 mt-2 w-full bg-white text-gray-700 border rounded-lg shadow-lg overflow-hidden z-20">
          <li>
            <Link
              to="/teacher-dashboard/profile"
              onClick={() => setUserOpen(false)}
              className="block px-4 py-2 hover:bg-gray-100 text-black"
            >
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
  );

  return (
    <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-md">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-3 relative">
        {/* Logo */}
        <Link to="/admin-dashboard" className="flex items-center gap-3">
         <h2 className="text-xl font-bold text-white mb-6">👩‍🏫 Teacher</h2>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {user && <UserDropdown />}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden !text-black focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full bg-slate-900 flex flex-col gap-3 px-4 py-4 md:hidden z-30">
            <NavLinks isMobile />
            {user && <UserDropdown isMobile />}
          </div>
        )}
      </div>
    </header>
  );
}
