const mongoose = require("mongoose");
const Schema = mongoose.Schema;

/**
 * Đại diện cho các khoa trong trường (CNTT, Kinh tế, Y dược…).
    Dùng để gom nhóm giảng viên, sinh viên và ngành học.
 */

const facultySchema = new Schema({
  name: { type: String, required: true },
  code: { type: String },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Faculty", facultySchema);
