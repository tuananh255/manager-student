const mongoose = require("mongoose");
const Schema = mongoose.Schema;
/**
 * Đại diện cho ngành đào tạo trong một khoa (Công nghệ phần mềm, Quản trị kinh doanh…).
    Dùng để phân loại sinh viên theo ngành, và gán giảng viên theo chuyên môn.
 */
const majorSchema = new Schema({
  name: { type: String, required: true },
  code: { type: String },
  facultyId: { type: Schema.Types.ObjectId, ref: "Faculty" },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Major", majorSchema);
