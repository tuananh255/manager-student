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
import ManagerStudent from './pages/admin/ManagerStudent'
import ManagerTeacher from './pages/admin/ManagerTeacher'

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
        {/* <Route element={<ProtectedRoute allowedRoles={["student"]} />}> */}
          <Route element={<StudenLayoutDashboard />}>
            <Route path="/sinh-vien-dashboard" element={<HomePageStuden />} />
            <Route path="/sinh-vien-dashboard/thong-tin" element={<InfoAllStudent/>} />
            <Route path="/sinh-vien-dashboard/lich-theo-tuan" element={<ScheduleByWeek/>} />
            <Route path="/sinh-vien-dashboard/lich-thi-theo-tuan" element={<ScheduleByWeek/>} />
          </Route>
        {/* </Route> */}
      </Route>

      <Route path="/giang-vien-login" element={<LoginTeacher />} />
      <Route element={<ProtectedRoute allowedRoles={["teacher"]} />}>
        <Route element={<TeacherLayout />}>
          <Route element={<TeacherLayoutDashboard />}>
            <Route path="/giang-vien-dashboard" element={<HomePageTeacher />} />
          </Route>
        </Route>
      </Route>

        {/* Admin */}
      
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin-dashboard" element={<AdminLayoutDashboard />}>
            <Route index element={<AdminDashboard />} />
            <Route path="quan-ly-sinh-vien" element={<ManagerStudent />} />
            <Route path="quan-ly-giang-vien" element={<ManagerTeacher />} />
          </Route>
        </Route>
      </Route>

    </Routes>
  </div>
  </>
  )
}

export default App
