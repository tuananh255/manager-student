import React from 'react'

export default function Product({product}) {
  return (
    <div className='w-[370px] h-[470px] border border-[#ddddd] product'>
        <div className="product_img">
            <img src="https://media.dau.edu.vn/Media/1_TH1057/FolderFunc/202411/Images/anh-bia-nganh-02-1-20241128044628-e.jpg" alt="" />
        </div>
        <div className="p-4 product_des">
            <h3>Ngành thiết kế đồ hoạ</h3>
            <p className='py-2'>Kết hợp sáng tạo nghệ thuật, đào tạo những nhà thiết kế trẻ đầy năng động</p>
            <button className='btn-product bg-[#cb0914] text-white !text-[14px] px-3 py-2 rounded '>Đăng ký</button>
        </div>
    </div>
  )
}
