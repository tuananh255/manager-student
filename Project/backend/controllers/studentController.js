const Student = require("../models/Student.model");

// Tạo sinh viên mới
exports.createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ success: true, data: student });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message });
  }
};

// Lấy danh sách sinh viên (có thể phân trang, lọc theo ngành/khoa)
exports.getStudents = async (req, res) => {
  try {
    const { page = 1, limit = 20, majorId, facultyId } = req.query;
    const filter = {};
    if (majorId) filter.majorId = majorId;
    if (facultyId) filter.facultyId = facultyId;

    const students = await Student.find(filter)
      .populate("facultyId", "name")
      .populate("majorId", "name")
      .populate("enrolledCourses", "code name credit")
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Student.countDocuments(filter);

    res.json({ success: true, data: students, total, page: parseInt(page) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Lấy thông tin một sinh viên theo ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate("facultyId", "name")
      .populate("majorId", "name")
      .populate("enrolledCourses", "code name credit");
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });
    res.json({ success: true, data: student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Cập nhật sinh viên
exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });
    res.json({ success: true, data: student });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message });
  }
};

// Xóa sinh viên
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });
    res.json({ success: true, message: "Student deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
