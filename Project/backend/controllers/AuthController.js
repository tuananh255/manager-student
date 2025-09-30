const  {User, Teacher}  =require("../models")
const jwt = require("jsonwebtoken");
const createUser = async (req, res) => {
  try {
    const { username, email, password, role, phone } = req.body;
    // Kiểm tra dữ liệu bắt buộc
    if (!username || !email || !password || !role) {
      return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin!" });
    }
    // Kiểm tra email hoặc username đã tồn tại
    const existingUser = await User.findOne({
      $or: [{ username }, { email }]
    });
    if (existingUser) {
      return res.status(400).json({ message: "Username hoặc Email đã tồn tại!" });
    }
    const newUser = new User({
      username,
      email,
      password, // sẽ tự hash trong pre-save
      role,
      phone
    });

    await newUser.save();

    res.status(201).json({
      message: "Tạo tài khoản thành công!",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        phone: newUser.phone,
        isActive: newUser.isActive
      }
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: "Lỗi server khi tạo tài khoản!" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;

    if (!usernameOrEmail || !password) {
      return res.status(400).json({ message: "Vui lòng nhập username/email và mật khẩu!" });
    }

    // Tìm user theo username hoặc email
    const user = await User.findOne({
      $or: [{ username: usernameOrEmail.toLowerCase() }, { email: usernameOrEmail.toLowerCase() }]
    });

    if (!user) {
      return res.status(400).json({ message: "Người dùng không tồn tại!" });
    }

    // So sánh mật khẩu
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Mật khẩu không chính xác!" });
    }

    // Tạo JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role }, // payload
      process.env.JWT_SECRET || "mysecretkey", // key bí mật
      { expiresIn: "1d" } // hết hạn sau 1 ngày
    );
     let teacherProfile = null;
    if (user.role === "teacher") {
      teacherProfile = await Teacher.findOne({ userId: user._id })
        .select("_id teacherCode fullName facultyId majorIds");
    }

    res.status(200).json({
      message: "Đăng nhập thành công!",
      token,
      user: {
        id: user._id,
        teacherProfile,
        username: user.username,
        email: user.email,
        role: user.role,
        phone: user.phone
      }
    });
    console.log(user)
  } catch (error) {
    console.error("Error logging in:", error);
    res.status(500).json({ message: "Lỗi server khi đăng nhập!" });
  }
};
module.exports = { createUser , loginUser }