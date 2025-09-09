import React from "react";
import { Link } from "react-router-dom";

export default function UAKDFooter() {
  return (
    <footer className="text-white mt-12">
      <div className="bg-[#710310]">
        <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo + Info */}
          <div className="">
            <div className="items-center flex justify-center ">
              <img
                src="https://media.dau.edu.vn/Media/1_TH1057/Images/logo-dhktdn-150.png"
                alt="UAKD"
                className="h-20 mb-4"
              />
            </div>
            <p className="font-bold text-center py-3">Trường đại học kiến trúc đà nẵng</p>
            <p className="text-center">danang architecture university</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li><Link to="/gioi-thieu" className="hover:text-yellow-400">Giới thiệu</Link></li>
              <li><Link to="/tuyen-sinh" className="hover:text-yellow-400">Tuyển sinh</Link></li>
              <li><Link to="/dao-tao" className="hover:text-yellow-400">Đào tạo</Link></li>
              <li><Link to="/sinh-vien" className="hover:text-yellow-400">Sinh viên</Link></li>
              <li><Link to="/tuyen-dung" className="hover:text-yellow-400">Tuyển dụng</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-3">Mạng xã hội</h3>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-500">
                Facebook
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-red-500">
                YouTube
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-3">Đăng ký nhận tin</h3>
            <p className="text-sm mb-2">Nhập email để nhận thông tin mới nhất từ trường.</p>
            
          </div>
        </div>
      </div>

      <div className="bg-[#cb0914] text-center py-4 text-sm">
        © {new Date().getFullYear()} Copyright 2020 Trường Đại Học Kiến Trúc Đà Nẵng
      </div>
    </footer>
  );
}
