const Semester = require("../models/Semester.model");

// Lấy danh sách học kỳ
exports.getAllSemesters = async (req, res) => {
  try {
    const semesters = await Semester.find().sort({ startDate: -1 });
    res.json(semesters);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server khi lấy danh sách học kỳ" });
  }
};

// Tạo học kỳ mới
exports.createSemester = async (req, res) => {
  try {
    const semester = new Semester(req.body);
    await semester.save();
    res.status(201).json(semester);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Tạo học kỳ thất bại", error: err.message });
  }
};

// Cập nhật học kỳ
exports.updateSemester = async (req, res) => {
  try {
    const semester = await Semester.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!semester) return res.status(404).json({ message: "Không tìm thấy học kỳ" });
    res.json(semester);
  } catch (err) {
    res.status(400).json({ message: "Cập nhật học kỳ thất bại", error: err.message });
  }
};

// Xoá học kỳ
exports.deleteSemester = async (req, res) => {
  try {
    const semester = await Semester.findByIdAndDelete(req.params.id);
    if (!semester) return res.status(404).json({ message: "Không tìm thấy học kỳ" });
    res.json({ message: "Đã xoá học kỳ" });
  } catch (err) {
    res.status(500).json({ message: "Xoá học kỳ thất bại", error: err.message });
  }
};
