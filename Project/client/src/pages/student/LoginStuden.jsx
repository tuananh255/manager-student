import Meta from "../../components/Meta";

export default function LoginStuden() {
  return (
    <div className="flex flex-col min-h-screen">
      <Meta title='Đăng nhập' description='Đăng nhập hệ thống cổng sinh viên'/>
      {/* Header */}
      <header className="bg-[#cb0914] text-white py-3">
        <div className="container mx-auto">
          <div className="flex justify-center items-center">
            <img
              width={70}
              height={70}
              className="mr-2"
              src="https://media.dau.edu.vn/Media/1_TH1057/Images/logo-dhktdn-150.png"
              alt=""
            />
            <h4 className="text-[20px] font-bold">
              TRƯỜNG ĐẠI HỌC KIẾN TRÚC ĐÀ NẴNG
            </h4>
          </div>
        </div>
      </header>

      {/* Nội dung chính */}
      <main className="flex-grow container mx-auto">
        <div className="flex h-[700px] w-full">
          <div className="w-full  flex items-center justify-center">
            <img
              className=""
              src="https://media.dau.edu.vn/Media/2_SVDAU/FolderFunc/202108/Images/img-2009jpg-20210829043636-e.jpg"
              alt="leftSideImage"
            />
          </div>
          <div className="w-full flex flex-col items-center justify-center">
            <form className="md:w-96 w-80 flex flex-col items-center justify-center">
              <h4 className="text-3xl text-gray-900 font-medium">CỔNG THÔNG TIN SINH VIÊN</h4>
              <h5 className="text-4xl text-gray-500/90 mt-3">
              ĐĂNG NHẬP HỆ THỐNG
              </h5>
              

              <div className="flex mt-5 items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                <input
                  type="text"
                  placeholder="Nhập mã số sinh viên"
                  className="bg-transparent text-gray-500/80 
                          placeholder-gray-500/80 outline-none text-sm w-full h-full"
                  required
                />
              </div>

              <div className="flex mb-5 items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                <input
                  type="password"
                  placeholder="Nhập mật khẩu"
                  className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none 
                          text-sm w-full h-full"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-8 w-full h-11 rounded-full text-white bg-[#ff5a00] hover:opacity-90 transition-opacity"
              >
                ĐĂNG NHẬP
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#cb0914] text-center py-4 text-sm text-white">
        © {new Date().getFullYear()} Trường Đại Học Kiến Trúc Đà Nẵng
      </footer>
    </div>
  );
}
