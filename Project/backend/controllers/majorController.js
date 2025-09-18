const Major = require("../models/Major.model");

// 📍 Tạo mới ngành
exports.createMajor = async (req, res) => {
  try {
    const major = new Major(req.body);
    await major.save();
    res.status(201).json(major);
  } catch (err) {
    res.status(400).json({ message: "Lỗi khi tạo ngành", error: err.message });
  }
};

// 📍 Lấy tất cả ngành (populate để lấy tên khoa)
exports.getAllMajors = async (req, res) => {
  try {
    const majors = await Major.find().populate("facultyId", "name code");
    res.json(majors);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi lấy danh sách ngành", error: err.message });
  }
};

// 📍 Lấy ngành theo ID
exports.getMajorById = async (req, res) => {
  try {
    const major = await Major.findById(req.params.id).populate("facultyId", "name code");
    if (!major) return res.status(404).json({ message: "Không tìm thấy ngành" });
    res.json(major);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi lấy ngành", error: err.message });
  }
};

// 📍 Cập nhật ngành
exports.updateMajor = async (req, res) => {
  try {
    const major = await Major.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!major) return res.status(404).json({ message: "Không tìm thấy ngành" });
    res.json(major);
  } catch (err) {
    res.status(400).json({ message: "Lỗi khi cập nhật ngành", error: err.message });
  }
};

// 📍 Xoá ngành
exports.deleteMajor = async (req, res) => {
  try {
    const major = await Major.findByIdAndDelete(req.params.id);
    if (!major) return res.status(404).json({ message: "Không tìm thấy ngành" });
    res.json({ message: "Đã xoá ngành thành công" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi xoá ngành", error: err.message });
  }
};
