import React, { useEffect, useState } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Edit, User } from "lucide-react";

export default function TeacherProfile() {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    const storedProfile = sessionStorage.getItem("user");
    if (storedProfile) {
      const data = JSON.parse(storedProfile);
      setProfile(data);
      setFormData({
        username: data.username || "",
        email: data.email || "",
        phone: data.phone || "",
      });
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedProfile = { ...profile, ...formData };
    sessionStorage.setItem("user", JSON.stringify(updatedProfile));
    setProfile(updatedProfile);
    alert("Cập nhật thành công!");
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-indigo-600 mb-6">Hồ sơ cá nhân</h1>

      {/* Card hiển thị thông tin */}
      <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-4xl font-bold">
            {profile.name ? profile.name[0].toUpperCase() : <User className="w-10 h-10" />}
          </div>
        </div>

        {/* Thông tin */}
        <div className="flex-1 space-y-2 w-full">
          <p>
            <span className="font-medium text-gray-700">Tên: </span> {profile.username}
          </p>
          <p>
            <span className="font-medium text-gray-700">Email: </span> {profile.email}
          </p>
          <p>
            <span className="font-medium text-gray-700">Số điện thoại: </span>{" "}
            {profile.phone || "-"}
          </p>
          <p>
            <span className="font-medium text-gray-700">Vai trò: </span> {profile.role || "Teacher"}
          </p>
        </div>

        {/* Nút chỉnh sửa */}
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline" className="self-start md:self-center flex items-center gap-2">
              <Edit className="w-4 h-4" /> Chỉnh sửa
            </Button>
          </DrawerTrigger>
          <DrawerContent className="max-w-md">
            <DrawerHeader>
              <DrawerTitle>Chỉnh sửa hồ sơ</DrawerTitle>
            </DrawerHeader>
            <form onSubmit={handleSubmit} className="space-y-4 p-4">
              <div>
                <label className="block mb-1 font-medium text-gray-700">Tên</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-indigo-400"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-indigo-400"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-gray-700">Số điện thoại</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-indigo-400"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                Lưu thay đổi
              </Button>
            </form>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
}
