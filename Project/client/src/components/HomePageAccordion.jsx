import React, { useState, useRef, useEffect } from "react";

export default function HomePageAccordion() {
  const [activeIndex, setActiveIndex] = useState(0); // mở mặc định item đầu tiên
  const contentRefs = useRef([]);

  const accordionData = [
    {
      title: "LỊCH SỬ HÌNH THÀNH",
      content:
        `Ngày 27 tháng 11 năm 2006, Thủ tướng Chính phủ Nước CHXHCN Việt Nam Nguyễn Tấn Dũng đã ký Quyết định số 270/2006/QĐ-TTg thành lập TRƯỜNG ĐẠI HỌC KIẾN TRÚC ĐÀ NẴNG. Trường được công nhận là "Trường đại học đạt chuẩn chất lượng cơ sở giáo dục đại học quốc gia" và là TRƯỜNG ĐẠI HỌC TƯ THỤC đào tạo đa ngành nằm trong hệ thống giáo dục đại học của Nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.`
    },
    {
      title: "TẦM NHÌN ĐẾN NĂM 2030",
      content:
        "Phát triển thành trường đại học thông minh theo định hướng ứng dụng, là một trong những trường đại học hàng đầu về chuyển đổi số."
    },
    {
      title: "SỨ MỆNH",
      content:
        "Trường Đại học Kiến trúc Đà Nẵng phát triển thành trường đại học thông minh theo định hướng ứng dụng; là một trong những trường đại học thông minh góp phần đắc lực thực hiện thành công mục tiêu chuyển đổi số quốc gia; đào tạo nguồn nhân lực chất lượng cao, có khả năng hội nhập quốc tế và đáp ứng tốt với những yêu cầu của thời đại mới; xây dựng môi trường nghiên cứu khoa học ứng dụng hiện đại, làm động lực thúc đẩy phát triển kinh tế tri thức; và góp phần nâng cao chất lượng cuộc sống của nhân dân."
    }
  ];

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-6 border rounded-lg shadow-md overflow-hidden">
      {accordionData.map((item, index) => (
        <div key={index} className="border-b last:border-b-0">
          <button
            onClick={() => toggleIndex(index)}
            className={`w-full flex justify-between items-center px-4 py-3 font-medium text-gray-800 transition-all duration-300 ${
              activeIndex === index ? "bg-[rgb(226,30,30)] text-white" : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            <span>{item.title}</span>
            <span
              className={`transition-transform duration-300 ${
                activeIndex === index ? "rotate-180" : "rotate-0"
              }`}
            >
              ▼
            </span>
          </button>
          <div
            ref={(el) => (contentRefs.current[index] = el)}
            style={{
              maxHeight:
                activeIndex === index
                  ? `${contentRefs.current[index]?.scrollHeight}px`
                  : "0px",
            }}
            className="overflow-hidden transition-max-height duration-500 px-4"
          >
            <p className="py-3">{item.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
