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


export const menuAdmin = [
  { path: "/admin-dashboard", label: "Trang chủ" },

  {
    label: "Quản lý sinh viên",
    children: [
      { path: "/admin-dashboard/manager-student", label: "Danh sách sinh viên" },
      { path: "/admin-dashboard/manager-student/add", label: "Thêm sinh viên" },
      { path: "/admin-dashboard/manager-student/point", label: "Quản lý điểm" },
    ],
  },

  {
    label: "Quản lý giảng viên",
    children: [
      { path: "/admin-dashboard/manager-teacher", label: "Danh sách giảng viên" },
      { path: "/admin-dashboard/manager-teacher/add", label: "Thêm giảng viên" },
      // { path: "/admin-dashboard/manager-teacher/assign", label: "Phân công giảng dạy" },
    ],
  },

  {
    label: "Quản lý lớp học",
    children: [
      { path: "/admin-dashboard/manager-class", label: "Danh sách lớp học" },
      { path: "/admin-dashboard/schedulebyweek", label: "Thời khoá biểu" },
    ],
  },

  {
    label: "Quản lý môn học",
    children: [
      { path: "/admin-dashboard/course", label: "Danh sách môn học" },
    ],
  },

  // {
  //   label: "Quản lý tài khoản",
  //   children: [
  //     { path: "/admin-dashboard/tai-khoan", label: "Danh sách tài khoản" },
  //     { path: "/admin-dashboard/phan-quyen", label: "Phân quyền" },
  //   ],
  // },

  // {
  //   label: "Thông báo",
  //   children: [
  //     { path: "/admin-dashboard/thong-bao", label: "Danh sách thông báo" },
  //     { path: "/admin-dashboard/thong-bao/them-moi", label: "Gửi thông báo" },
  //   ],
  // },

  {
    label: "Hệ thống",
    children: [
      { path: "/admin-dashboard/cai-dat", label: "Cài đặt" },
      { path: "/admin-dashboard/logs", label: "Nhật ký hệ thống" },
    ],
  },
];
export const menuTeacher = [
  { path: "/teacher-dashboard", label: "Trang chủ" },

  {
    label: "Quản lý lớp học",
    children: [
      { path: "/teacher-dashboard/my-classes", label: "Danh sách lớp đang dạy" },
      { path: "/teacher-dashboard/schedule", label: "Thời khoá biểu" },
    ],
  },

  {
    label: "Quản lý sinh viên",
    children: [
      { path: "/teacher-dashboard/classes", label: "Danh sách sinh viên lớp mình" },
      // { path: "/teacher-dashboard/students/point", label: "Nhập điểm sinh viên" },
    ],
  },

  {
    label: "Quản lý môn học",
    children: [
      { path: "/teacher-dashboard/courses", label: "Môn học đang dạy" },
    ],
  },

  {
    label: "Hồ sơ cá nhân",
    children: [
      { path: "/teacher-dashboard/profile", label: "Hồ sơ" },
    ],
  },

  {
    label: "Thông báo",
    children: [
      { path: "/teacher-dashboard/notifications", label: "Thông báo mới" },
    ],
  },
];
