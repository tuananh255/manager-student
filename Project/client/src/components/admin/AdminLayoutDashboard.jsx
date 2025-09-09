import { Outlet, Link, useLocation } from "react-router-dom";
import { menuItems2 } from "../../data";
import HeaderAdmin from "./HeaderAdmin";

export default function AdminLayoutDashboard() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <HeaderAdmin />
      {/* Nội dung chính */}
        <div className="flex flex-1">
          {/* Sidebar bên trái */}
          <aside className="w-1/3 md:w-1/4 lg:w-1/5 bg-gray-800 text-white p-4">
            <h2 className="text-lg font-semibold mb-4">Menu</h2>
            <nav className="flex flex-col gap-3">
              {menuItems2.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`p-2 rounded transition ${
                    location.pathname === item.path
                      ? "bg-indigo-500 text-white"
                      : "hover:bg-gray-700"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>

          {/* Nội dung bên phải */}
          <main className="flex-1 p-6 bg-white">
            <Outlet />
          </main>
        </div>
    </div>
  );
}
