export const weekDaysLabel = [
"Thứ 2",
"Thứ 3",
"Thứ 4",
"Thứ 5",
"Thứ 6",
"Thứ 7",
"Chủ nhật",
];
export   const scheduleData = {
morning: {
    0: {
    type: "study",
    subject: "Lập trình Web",
    class: "CNTT01",
    period: "Tiết 1-3",
    room: "A101",
    teacher: "Nguyễn Văn B",
    },
    2: {
    type: "exam",
    subject: "Toán rời rạc",
    class: "CNTT02",
    period: "Tiết 1-3",
    room: "Phòng A1",
    teacher: "Trần Văn C",
    },
},
afternoon: {
    1: {
    type: "study",
    subject: "Cơ sở dữ liệu",
    class: "CNTT01",
    period: "Tiết 4-6",
    room: "B202",
    teacher: "Lê Thị D",
    },
    4: {
    type: "study",
    subject: "Mạng máy tính",
    class: "CNTT03",
    period: "Tiết 4-6",
    room: "C303",
    teacher: "Phạm Văn E",
    },
},
};

export   const menuItems = [
    { path: "/sinh-vien-dashboard", label: "Trang chủ" },
    { path: "/sinh-vien-dashboard/thong-tin", label: "Thông tin chung" },
    { path: "/sinh-vien-dashboard/hoc-tap", label: "Học tập" },
    { path: "/sinh-vien-dashboard/hoc-phi", label: "Học phí" },
    { path: "/sinh-vien-dashboard/dang-ky-hoc-phan", label: "Đăng ký học phần" },
  ];

export   const menuItems1 = [
    { path: "/giang-vien-dashboard", label: "Trang chủ" },
    { path: "/giang-vien-dashboard/thong-tin", label: "Thông tin chung" },
    { path: "/giang-vien-dashboard/quan-ly-sinh-vien", label: "Quản lý sinh viên" },
    { path: "/giang-vien-dashboard/quan-ly-hoc-phan", label: "Quản lý học phần" },
    { path: "/giang-vien-dashboard/nhap-diem", label: "Nhập điểm" },
  ];
export   const menuItems2 = [
    { path: "/admin-dashboard", label: "Trang chủ" },
    { path: "/admin/quan-ly-sinh-vien", label: "Quản lý sinh viên" },
    { path: "/admin/quan-ly-giang-vien", label: "Quản lý giảng viên" },
  ];