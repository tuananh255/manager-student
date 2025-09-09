import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function UAKDHeader() {
  const navLinks1 = [
    { title: "GIỚI THIỆU", href: "/gioi-thieu" },
    { title: "TUYỂN SINH", href: "/tuyen-sinh" },
    { title: "ĐÀO TẠO", href: "/dao-tao" },
    { title: "SINH VIÊN", href: "/sinh-vien" },
  ];
  const navLinks2 = [
    { title: "KHCN&HTQT", href: "/gioi-thieu" },
    { title: "ĐBCL", href: "/tuyen-sinh" },
    { title: "EMAGAZINE", href: "/dao-tao" },
    { title: "TUYỂN DỤNG", href: "/sinh-vien" },
  ];
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 5);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed w-full z-50">
  
      <header className="bg-[#c41313] text-white py-3">
        <div className="container mx-auto">
          <div className="flex justify-between items-center">
            <h4 className="text-[20px] font-bold">TRƯỜNG ĐẠI HỌC KIẾN TRÚC ĐÀ NẴNG</h4>
            <div className="">
              <Link to='/sinh-vien-login'>Sinh Viên</Link>
              <span className="mx-5">|</span>
              <Link to='/giang-vien-login'>Giảng viên</Link>
            </div>
          </div>
        </div>
      </header>
      <div className="bg-[#6d6d6d] text-white py-4">
        <div className="container mx-auto relative">
          <div className="flex justify-between">
            <div className="">
              {
                navLinks1.map((item,index)=>(
                  <Link className="px-2" to={item.href} key={index}>{item.title}</Link>
                ))
              }
            </div>
            <div className="">
              {
                navLinks2.map((item,index)=>(
                  <Link className="px-2" to={item.href} key={index}>{item.title}</Link>
                ))
              }
            </div>
          </div>
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <img src="https://media.dau.edu.vn/Media/1_TH1057/Images/logo-dhktdn-150.png" alt="" />
          </div>
        </div>
      </div>
    </header>
  );
}
