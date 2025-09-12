import { Outlet, Link, useLocation } from "react-router-dom";
import HeaderTeacher from "./HeaderTeacher";
import { menuTeacher } from "../../data";
import { useState } from "react";
import {
  Home,
  Users,
  BookOpen,
  Calendar,
  Bell,
  User,
  ChevronDown,
} from "lucide-react";

const icons = {
  "Trang chủ": <Home className="w-5 h-5" />,
  "Quản lý lớp học": <BookOpen className="w-5 h-5" />,
  "Quản lý sinh viên": <Users className="w-5 h-5" />,
  "Quản lý môn học": <BookOpen className="w-5 h-5" />,
  "Hồ sơ cá nhân": <User className="w-5 h-5" />,
  "Thông báo": <Bell className="w-5 h-5" />,
  "Thời khoá biểu": <Calendar className="w-5 h-5" />,
};

export default function TeacherLayoutDashboard() {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (label) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <HeaderTeacher />

      {/* Main */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800 text-gray-200 p-4">
          <h2 className="text-xl font-bold text-white mb-6">👩‍🏫 Teacher</h2>
          <nav className="space-y-2 mt-3">
            {menuTeacher.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <div>
                    <button
                      onClick={() => toggleMenu(item.label)}
                      className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-gray-700 transition"
                    >
                      <span className="flex items-center gap-2">
                        {icons[item.label]} {item.label}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openMenus[item.label] ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openMenus[item.label] && (
                      <div className="flex flex-col gap-1 ml-7 mt-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className={`px-3 py-2 rounded-md text-sm transition ${
                              isActive(child.path)
                                ? "bg-indigo-600 text-white"
                                : "hover:bg-gray-700"
                            }`}
                          >
                            {icons[child.label] || null} {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                      isActive(item.path)
                        ? "bg-indigo-600 text-white"
                        : "hover:bg-gray-700"
                    }`}
                  >
                    {icons[item.label]} {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 p-6 bg-white shadow-inner rounded-tl-xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
