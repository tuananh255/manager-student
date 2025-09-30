import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import NotFound from './pages/NotFound'
import MainLayout from './components/MainLayout'
import StudenLayout from './components/student/StudenLayout'
import TeacherLayout from './components/teacher/TeacherLayout'
import LoginStuden from './pages/student/LoginStuden'
import LoginTeacher from './pages/teacher/LoginTeacher'
import HomePageStuden from './pages/student/HomePageStuden'
import StudenLayoutDashboard from './components/student/StudenLayoutDashboard'
import TeacherLayoutDashboard from './components/teacher/TeacherLayoutDashboard'
import HomePageTeacher from './pages/teacher/HomePageTeacher'
import InfoAllStudent from './pages/student/InfoAllStudent'
import ScheduleByWeek from './pages/ScheduleByWeek'
import AdminLayout from './components/admin/AdminLayout'
import ProtectedRoute from './components/ProtectedRoute '
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminLayoutDashboard from './components/admin/AdminLayoutDashboard'
import StudentList from './pages/admin/StudentList'
import StudentAdd from './pages/admin/StudentAdd'
import StudentEdit from './pages/admin/StudentEdit'
import GradeList from './pages/admin/GradeList'
import TeacherPage from './pages/admin/TeacherPage'
import TeacherAdd from './pages/admin/TeacherAdd'
import TeacherEdit from './pages/admin/TeacherEdit'
import AssignTeaching from './pages/admin/AssignTeaching'
import ClassSectionList from './pages/admin/ClassSectionList'
import ClassSectionForm from './components/admin/ClassSectionForm'
import ScheduleManagement from './pages/admin/ScheduleManagement'
import CoursePage from './pages/admin/CoursePage'
import AdminProfile from './pages/admin/AdminProfile'
import NotFoundPage from './pages/NotFoundPage'
import TeacherProfile from './pages/teacher/TeacherProfile'
import MyClasses from './pages/teacher/MyClasses'
import ClassDetail from './pages/teacher/ClassDetail'
import TeacherSchedule from './pages/teacher/TeacherSchedule'
import TeacherClasses from './pages/teacher/TeacherClasses'
import TeacherClassDetail from './pages/teacher/TeacherClassDetail'
import TeacherGradeInput from './pages/teacher/TeacherGradeInput'
import TeacherCourses from './pages/teacher/TeacherCourses'
import FacultyPage from './pages/admin/FacultyPage'
import { Toaster } from 'react-hot-toast'
import MajorPage from './pages/admin/MajorPage'
import EnrollmentAdmin from './pages/admin/EnrollmentAdmin'
import RegisterClassSection from './pages/student/RegisterClassSection'
import SemesterList from './pages/admin/SemesterList'
import ClassSectionDetail from './pages/admin/ClassSectionDetail'
import StudentGrades from './pages/student/StudentGrades'

function App() {

  return (
    <>
    <div className="">
      <Routes>
      {/* Main Layout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<StudenLayout />}>
        <Route path="/sinh-vien-login" element={<LoginStuden />} />
        <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
          <Route element={<StudenLayoutDashboard />}>
            <Route path="/sinh-vien-dashboard" element={<HomePageStuden />} />
            <Route path="/sinh-vien-dashboard/thong-tin" element={<InfoAllStudent/>} />
            <Route path="/sinh-vien-dashboard/lich-theo-tuan" element={<ScheduleByWeek/>} />
            <Route path="/sinh-vien-dashboard/lich-thi-theo-tuan" element={<ScheduleByWeek/>} />
            <Route path="/sinh-vien-dashboard/dang-ky-hoc-phan" element={<RegisterClassSection/>} />
            <Route path="/sinh-vien-dashboard/diem" element={<StudentGrades/>} />
            <Route path="*" element={<NotFoundPage />} />
            
          </Route>
        </Route>
      </Route>

      <Route path="/giang-vien-login" element={<LoginTeacher />} />
        <Route element={<ProtectedRoute allowedRoles={["teacher"]} />}>
          <Route element={<TeacherLayout />}>
            <Route path="/teacher-dashboard" element={<TeacherLayoutDashboard />}>
              <Route index element={<HomePageTeacher />} />
              {/* hồ sơ */}
              <Route path="profile" element={<TeacherProfile />} />
              {/* lớp học của giáo viên */}
              <Route path="my-classes" element={<MyClasses />} />
              {/* danh sách chi tiết lớp */}
              <Route path="classes-detail/:id" element={<ClassDetail />} />
              {/* thời khoá biểu */}
              <Route path="schedule" element={<TeacherSchedule />} />
              {/* lớp học */}
              <Route path="classes" element={<TeacherClasses />} />
              {/* xem chi tiết lớp học */}
              <Route path="classes/:classId" element={<TeacherClassDetail />} />
              {/* nhập điểm sinh viên theo lớp */}
              <Route path="classes/:classId/grades" element={<TeacherGradeInput />} />
              {/* trang môn học đang dạy */}
              <Route path="courses" element={<TeacherCourses />} />

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Route>

        {/* Admin */}
      
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin-dashboard" element={<AdminLayoutDashboard />}>
            <Route index element={<AdminDashboard />} />
            {/* profile */}
            <Route path="profile" element={<AdminProfile />} />
            {/* giảng viên */}
            <Route path="manager-teacher" element={<TeacherPage />} />
            <Route path="manager-teacher/add" element={<TeacherAdd />} />
            <Route path="manager-teacher/update/:id" element={<TeacherEdit />} />
            <Route path="manager-teacher/assign" element={<AssignTeaching />} />
            {/* sinh viên */}
            <Route path="manager-student" element={<StudentList />} />
            <Route path="manager-student/add" element={<StudentAdd />} />
            <Route path="manager-student/:id" element={<StudentEdit />} />
            <Route path="manager-student/point" element={<GradeList />} />
            {/* quản lý lớp học */}
            <Route path="manager-class" element={<ClassSectionList />} />
            <Route path="manager-sections/new" element={<ClassSectionForm />} />
            <Route path="manager-sections/edit/:id" element={<ClassSectionForm />} />
            {/* quản lí lớp học phần */}
            <Route path="manager-enrollment" element={<EnrollmentAdmin />} />
             <Route path="manager-enrollment/:id" element={<ClassSectionDetail />} />
            {/* thời khoá bỉu */}
            <Route path="schedulebyweek" element={<ScheduleManagement />} />
            {/* quản lý môn học */}
            <Route path="course" element={<CoursePage />} />
            {/* khoa */}
            <Route path="faculty" element={<FacultyPage />} />
            <Route path="major" element={<MajorPage />} />
            <Route path="semester" element={<SemesterList />} />
            <Route path="*" element={<NotFoundPage />} />
            
          </Route>
        </Route>
      </Route>

    </Routes>
     <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '8px',
            background: '#333',
            color: '#fff',
            padding: '12px 16px',
          },
        }}
      />
  </div>
  </>
  )
}

export default App
