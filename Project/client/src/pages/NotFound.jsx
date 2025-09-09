import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-red-600">
      <div className="text-center px-6">
        <h1 className="text-9xl font-extrabold text-yellow-400 drop-shadow-lg">
          404
        </h1>
        <p className="text-2xl md:text-3xl font-semibold text-white mt-4">
          Oops! Trang bạn tìm không tồn tại.
        </p>
        <p className="mt-2 text-lg text-white/80">
          Có thể đường dẫn bị sai hoặc trang đã bị xoá.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 px-8 py-3 text-lg font-bold text-red-600 bg-yellow-400 rounded-full shadow-md hover:bg-yellow-300 transition duration-300"
        >
          Quay lại Trang Chủ
        </Link>
      </div>
    </div>
  );
}
