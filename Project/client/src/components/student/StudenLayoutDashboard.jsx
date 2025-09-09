import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import HeaderStuden from "./HeaderStuden";
import { menuItems } from "../../data";

export default function StudenLayoutDashboard() {
  const location = useLocation();



  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <HeaderStuden />

      {/* Nội dung chính */}
      <div className="bg-[#ccc] flex flex-1">
        {/* Sidebar bên trái */}
        <aside className="w-1/3 md:w-1/4 lg:w-1/5 bg-indigo-50  border-r p-4">
          <h2 className="text-lg font-semibold mb-4 text-indigo-700">Menu</h2>
          <nav className="flex flex-col gap-1 ">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`p-2 rounded transition ${
                  location.pathname === item.path
                    ? "bg-[#c41313] text-white"
                    : "!text-gray-700 hover:bg-[#eb9999]"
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
