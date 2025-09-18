const Faculty = require("../models/Faculty.model");

// 📍 Tạo mới khoa
exports.createFaculty = async (req, res) => {
  try {
    const faculty = new Faculty(req.body);
    await faculty.save();
    res.status(201).json(faculty);
  } catch (err) {
    res.status(400).json({ message: "Lỗi khi tạo khoa", error: err.message });
  }
};

// 📍 Lấy tất cả khoa
exports.getAllFaculties = async (req, res) => {
  try {
    const faculties = await Faculty.find()
    .populate("teachers")  // virtual
    .populate("majors");   // virtual;
    res.json(faculties);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi lấy danh sách khoa", error: err.message });
  }
};

// 📍 Lấy khoa theo ID
exports.getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    if (!faculty) return res.status(404).json({ message: "Không tìm thấy khoa" });
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi lấy khoa", error: err.message });
  }
};

// 📍 Cập nhật khoa
exports.updateFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!faculty) return res.status(404).json({ message: "Không tìm thấy khoa" });
    res.json(faculty);
  } catch (err) {
    res.status(400).json({ message: "Lỗi khi cập nhật khoa", error: err.message });
  }
};

// 📍 Xoá khoa
exports.deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!faculty) return res.status(404).json({ message: "Không tìm thấy khoa" });
    res.json({ message: "Đã xoá khoa thành công" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi xoá khoa", error: err.message });
  }
};
