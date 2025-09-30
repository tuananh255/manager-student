import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { IoHomeSharp, IoNotifications } from "react-icons/io5";
import toast from "react-hot-toast";

export default function HeaderStudent() {
  const [user, setUser] = useState(null);
  const [userOpen, setUserOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Lấy thông tin user từ sessionStorage
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    toast.success("Đăng xuất thành công")
    navigate("/sinh-vien-login");
  };

  const NavLinks = ({ isMobile }) => (
    <div className={`flex ${isMobile ? "flex-col gap-3" : "items-center gap-6"}`}>
     
    </div>
  );

  const UserDropdown = ({ isMobile }) => (
    <div className={`relative ${isMobile ? "w-full mt-2" : "w-48"}`}>
      <button
        type="button"
        onClick={() => setUserOpen(!userOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white text-gray-700 hover:bg-gray-100 transition w-full"
      >
        <img
          src={user?.avatarUrl || "https://via.placeholder.com/40"}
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
              to="/sinh-vien-dashboard/thong-tin"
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
    <header className="bg-[#c41313] text-white shadow-md">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-3 relative">
        {/* Logo */}
        <Link to="/sinh-vien-dashboard" className="flex items-center gap-3">
          <img
            src="https://cdn.haitrieu.com/wp-content/uploads/2022/03/Logo-DH-Kien-Truc-Da-Nang-DAU-1024x1024.png"
            alt="Logo"
            className="w-12"
          />
          <h2 className="font-bold text-white">Sinh viên</h2>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <NavLinks />
          {user && <UserDropdown />}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full bg-[#c41313] flex flex-col gap-3 px-4 py-4 md:hidden z-30">
            <NavLinks isMobile />
            {user && <UserDropdown isMobile />}
          </div>
        )}
      </div>
    </header>
  );
}
