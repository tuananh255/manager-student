import React, { useEffect, useRef, useState } from 'react'
import Slider from '../components/Slider'
import HomePageAccordion from '../components/HomePageAccordion';
import Title from '../components/Title';
import { Link, useLocation } from "react-router-dom";
import Product from '../components/Product';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const departments = [
    { name: "All", path: "/" },
    { name: "KHOA KIẾN TRÚC", path: "/kien-truc" },
    { name: "KHOA CẦU ĐƯỜNG", path: "/cau-duong" },
    { name: "KHOA CÔNG NGHỆ THÔNG TIN", path: "/cntt" },
    { name: "KHOA KỸ THUẬT ĐIỆN, ĐIỆN TỬ", path: "/dien-dien-tu" },
    { name: "KHOA KINH TẾ", path: "/kinh-te" },
    { name: "KHOA DU LỊCH", path: "/du-lich" },
    { name: "KHOA NGOẠI NGỮ", path: "/ngoai-ngu" },
    { name: "KHOA XÂY DỰNG", path: "/xay-dung" },
    { name: "KHOA THIẾT KẾ NỘI THẤT", path: "/noi-that" },
  ];
  const testimonials = [
    {
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      name: "Nguyễn Văn A",
      description: "D.A.U là nơi tuyệt vời để học tập và phát triển kỹ năng chuyên môn.",
      company: "Công ty ABC",
    },
    {
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      name: "Trần Thị B",
      description: "Giảng viên nhiệt tình, cơ sở vật chất hiện đại, tôi rất hài lòng!",
      company: "Công ty XYZ",
    },
    {
      avatar: "https://randomuser.me/api/portraits/men/55.jpg",
      name: "Lê Văn C",
      description: "Môi trường học tập thân thiện và nhiều cơ hội việc làm.",
      company: "Công ty DEF",
    },
    {
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      name: "Trần Thị B",
      description: "Giảng viên nhiệt tình, cơ sở vật chất hiện đại, tôi rất hài lòng!",
      company: "Công ty XYZ",
    },
    {
      avatar: "https://randomuser.me/api/portraits/men/55.jpg",
      name: "Lê Văn C",
      description: "Môi trường học tập thân thiện và nhiều cơ hội việc làm.",
      company: "Công ty DEF",
    },
    {
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      name: "Trần Thị B",
      description: "Giảng viên nhiệt tình, cơ sở vật chất hiện đại, tôi rất hài lòng!",
      company: "Công ty XYZ",
    },
    {
      avatar: "https://randomuser.me/api/portraits/men/55.jpg",
      name: "Lê Văn C",
      description: "Môi trường học tập thân thiện và nhiều cơ hội việc làm.",
      company: "Công ty DEF",
    },
  ];
   const prevRef = useRef(null);
  const nextRef = useRef(null);
  useEffect (() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 5);
    window.addEventListener("scroll", handleScroll);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div>
      <Slider />
      <div className="py-12 max-w-[1140px] mx-auto">
     <div className="flex justify-between items-start gap-10">
        <div className="w-[540px] h-[304px]">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/VIDEO_ID"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">CHÀO MỪNG BẠN ĐẾN VỚI D.A.U</h2>
          <HomePageAccordion />
        </div>
      </div>
      <div className="">
        <Title title='CÁC NGÀNH NỔI BẬT'/>
         <div className="flex flex-wrap items-center gap-2 text-sm md:text-base">
          {departments.map((dept, index) => {
            const isActive = location.pathname === dept.path; // true nếu đang active

            return (
              <React.Fragment key={index}>
                <Link
                  to={dept.path}
                  className={`px-1 transition-colors font-semibold duration-300 ${
                    isActive
                      ? "!text-red-600 font-bold border-b-2 border-red-600"
                      : "text-black hover:!text-red-600"
                  }`}
                >
                  {dept.name}
                </Link>
                {index !== departments.length - 1 && <span className="mx-2 text-gray-400">|</span>}
              </React.Fragment>
            );
          })}
        </div>
        <div className="gap-2 flex flex-wrap justify-between mt-5">
          <Product/>
          <Product/>
          <Product/>
          <Product/>
          <Product/>
          <Product/>
        </div>
      </div>
      </div>
      <div className="bg-[#cb0914] mt-5">
        <div className="py-10 max-w-[1140px] mx-auto text-center">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-10">
            VÌ SAO <span className="text-yellow-300">40000</span> SINH VIÊN CHỌN TRƯỜNG ĐẠI HỌC KIẾN TRÚC ĐÀ NẴNG
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 mt-6">
            <div className="bg-white rounded-lg p-4 text-center shadow-md hover:scale-105 transition-transform duration-300">
              <p className="text-5xl font-bold text-[#cb0914]">5</p>
              <p className="text-sm mt-2 text-gray-700">Đạt chuẩn Quốc gia về kiểm định chất lượng giáo dục</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center shadow-md hover:scale-105 transition-transform duration-300">
              <p className="text-5xl font-bold text-[#cb0914]">18</p>
              <p className="text-sm mt-2 text-gray-700">Ngành đào tạo</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center shadow-md hover:scale-105 transition-transform duration-300">
              <p className="text-5xl font-bold text-[#cb0914]">97%</p>
              <p className="text-sm mt-2 text-gray-700">Sinh viên có việc làm sau khi tốt nghiệp</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center shadow-md hover:scale-105 transition-transform duration-300">
              <p className="text-5xl font-bold text-[#cb0914]">100%</p>
              <p className="text-sm mt-2 text-gray-700">Phòng học được trang bị hiện đại</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center shadow-md hover:scale-105 transition-transform duration-300">
              <p className="text-5xl font-bold text-[#cb0914]">400</p>
              <p className="text-sm mt-2 text-gray-700">Giáo sư, Tiến sĩ, Thạc sĩ, Giảng viên chuyên môn</p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[1140px] mx-auto py-10 relative">
        <Title title='CẢM NHẬN VỀ D.A.U'/>
        {/* Nút custom */}
        <div
          ref={prevRef}
          className="absolute top-[60%] -left-5 transform -translate-y-1/2 z-10 bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-red-700"
        >
          &#10094;
        </div>
        <div
          ref={nextRef}
          className="absolute top-[60%] -right-5 transform -translate-y-1/2 z-10 bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-red-700"
        >
          &#10095;
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={3}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center text-center p-6 bg-[#e0e0e0] rounded-lg shadow-md">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-24 h-24 rounded-full object-cover mb-4"
                />
                <h4 className="text-lg font-semibold">{t.name}</h4>
                <p className="text-black mt-2">{t.description}</p>
                <h5 className="text-sm !text-red-600 mt-1">{t.company}</h5>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* <Title title='SỰ KIỆN'/> */}
      </div>
    </div>
  )
}
