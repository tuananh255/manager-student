const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Schema = mongoose.Schema;

/***
 * Chứa thông tin đăng nhập & phân quyền cho tất cả người dùng hệ thống (Admin, Sinh viên, Giảng viên).
Dùng để quản lý tài khoản, bao gồm: username, email, password (hash), role, trạng thái hoạt động.
Tách riêng để không phụ thuộc vào hồ sơ sinh viên/giảng viên (1 user có thể là sinh viên hoặc giảng viên).
👉 Ví dụ:
Admin đăng nhập quản trị.
Sinh viên đăng nhập xem điểm, đăng ký môn.
Giảng viên đăng nhập nhập điểm, quản lý lớp học.
 */


const userSchema = new Schema({
  username: { type: String, required: true, unique: true, trim: true, lowercase: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "student", "teacher"], required: true },
  phone: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model("User", userSchema);
