import { Outlet, Link, useLocation } from "react-router-dom";
import { menuAdmin } from "../../data";
import HeaderAdmin from "./HeaderAdmin";
import {
  Home,
  Users,
  GraduationCap,
  BookOpen,
  Settings,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const icons = {
  "Trang chủ": <Home className="w-5 h-5" />,
  "Quản lý sinh viên": <Users className="w-5 h-5" />,
  "Quản lý giảng viên": <GraduationCap className="w-5 h-5" />,
  "Quản lý môn học": <BookOpen className="w-5 h-5" />,
  "Hệ thống": <Settings className="w-5 h-5" />,
};

export default function AdminLayoutDashboard() {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (label) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <HeaderAdmin />

      {/* Main */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 text-gray-200 p-4">
          <h2 className="text-xl font-bold text-white mb-6">🎓 Admin</h2>
          <nav className="space-y-2 mt-3">
            {menuAdmin.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <div>
                    <button
                      onClick={() => toggleMenu(item.label)}
                      className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-slate-800 transition"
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
                            className={`px-3 py-3 rounded-md text-sm transition ${
                              isActive(child.path)
                                ? "bg-indigo-600 text-white"
                                : "hover:bg-slate-800"
                            }`}
                          >
                            {child.label}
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
                        : "hover:bg-slate-800"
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
