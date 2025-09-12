import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-slate-100 to-slate-200">
      <div className="bg-white shadow-xl rounded-2xl p-10 max-w-md text-center">
        <AlertCircle className="w-16 h-16 mx-auto text-red-500 mb-6" />
        <h1 className="text-5xl font-bold text-gray-800 mb-4">404</h1>
        <p className="text-lg text-gray-600 mb-6">
          Oops! Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
        </p>
        <Link
          to="/admin-dashboard"
          className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Quay về Dashboard
        </Link>
      </div>
    </div>
  );
}
