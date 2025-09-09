import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function UAKDSlider() {
  const slides = [
    {
      url: "https://media.dau.edu.vn/Media/1_TH1057/FolderFunc/202507/Images/dai-hoc-kien-truc-da-nang-2-20250722025338-e.png",
      title: "Chào mừng đến với Trường Đại học Kiến Trúc Đà Nẵng",
      subtitle: "Nơi kiến tạo tương lai cho các kiến trúc sư trẻ",
      btnText: "Tìm hiểu thêm",
      btnLink: "/gioi-thieu"
    },
    {
      url: "https://media.dau.edu.vn/Media/1_TH1057/Images/202012/4-20201225100608-e.jpg",
      title: "Tuyển sinh 2025",
      subtitle: "Hướng dẫn đăng ký và xét tuyển chi tiết",
      btnText: "Đăng ký ngay",
      btnLink: "/tuyen-sinh"
    },
    {
      url: "https://media.dau.edu.vn/Media/1_TH1057/FolderFunc/202507/Images/xet-tuyen-2025-01-20250731025748-e.png",
      title: "Xét tuyển chương trình tiên tiến",
      subtitle: "Cơ hội học tập quốc tế ngay tại Đà Nẵng",
      btnText: "Xem chi tiết",
      btnLink: "/dao-tao"
    }
  ];
  
  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full">
              {/* Ảnh nền */}
              <img
                src={slide.url}
                alt={slide.title}
                className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-contain"
              />
              {/* Overlay gradient + text */}
              <div className="absolute inset-0 bg-black/30 flex flex-col items-start justify-center px-6 md:px-16 lg:px-32">
                <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold mb-2">
                  {slide.title}
                </h2>
                <p className="text-white/90 text-sm md:text-lg mb-4">
                  {slide.subtitle}
                </p>
                <a
                  href={slide.btnLink}
                  className="bg-[#c41313] text-white px-6 py-2 rounded-full font-medium hover:bg-[#d03e3e] transition"
                >
                  {slide.btnText}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
