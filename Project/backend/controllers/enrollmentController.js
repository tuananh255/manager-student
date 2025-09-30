const mongoose = require("mongoose");
const Enrollment = require("../models/Enrollment.model");
const ClassSection = require("../models/ClassSection.model");
const Student = require("../models/Student.model");

// Đăng ký lớp học phần
exports.enrollClass = async (req, res) => {
  try {
    let { studentId, studentCode, classId } = req.body;
    console.log("📌 Payload nhận được:", req.body);

    // Nếu FE gửi studentCode thì tìm student
    if (!studentId && studentCode) {
      const student = await Student.findOne({ studentCode });
      if (!student) {
        return res.status(404).json({ message: "Không tìm thấy sinh viên" });
      }
      studentId = student._id;
    }

    // Ép kiểu ObjectId
    studentId = new mongoose.Types.ObjectId(studentId);
    classId = new mongoose.Types.ObjectId(classId);

    // Kiểm tra lớp học
    const classSection = await ClassSection.findById(classId);
    if (!classSection) {
      return res.status(404).json({ message: "Lớp học không tồn tại" });
    }

    // Kiểm tra số lượng
    if (classSection.currentStudents >= classSection.maxStudents) {
      return res.status(400).json({ message: "Lớp học đã đủ" });
    }

    // Kiểm tra đã đăng ký chưa
    const existing = await Enrollment.findOne({ studentId, classId });
    if (existing) {
      return res.status(400).json({ message: "Sinh viên đã đăng ký lớp này" });
    }

    // Tạo enrollment
    const enrollment = await Enrollment.create({
      studentId,
      classId,
      status: "enrolled",
    });

    // Cập nhật số lượng
    classSection.currentStudents += 1;
    await classSection.save();

    res.json({ message: "Đăng ký thành công", enrollment });
  } catch (err) {
    console.error("❌ Lỗi enrollClass:", err);
    res.status(500).json({ message: err.message });
  }
};

// Hủy đăng ký lớp học phần
exports.dropClass = async (req, res) => {
  try {
    let { studentId, classId } = req.body;

    studentId = new mongoose.Types.ObjectId(studentId);
    classId = new mongoose.Types.ObjectId(classId);

    const enrollment = await Enrollment.findOneAndDelete({ studentId, classId });
    if (!enrollment) {
      return res.status(404).json({ message: "Không tìm thấy đăng ký" });
    }

    const classSection = await ClassSection.findById(classId);
    if (classSection && classSection.currentStudents > 0) {
      classSection.currentStudents -= 1;
      await classSection.save();
    }

    res.json({ message: "Hủy đăng ký thành công" });
  } catch (err) {
    console.error("❌ Lỗi dropClass:", err);
    res.status(500).json({ message: err.message });
  }
};

// Lấy danh sách lớp đã đăng ký của sinh viên
exports.getStudentEnrollments = async (req, res) => {
  try {
    let { studentId } = req.params;
    studentId = new mongoose.Types.ObjectId(studentId);

    const enrollments = await Enrollment.find({ studentId })
      .populate({
        path: "classId",
        populate: [
          { path: "courseId", select: "name code" },
          { path: "teacherId", select: "fullName email" },
          { path: "semesterId", select: "name year" },
        ],
      })
      .populate("studentId", "fullName studentCode email");

    res.json({ success: true, data: enrollments });
  } catch (err) {
    console.error("❌ Lỗi getStudentEnrollments:", err);
    res.status(500).json({ message: err.message });
  }
};

// Admin: Lấy tất cả enrollments
exports.getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("studentId", "fullName studentCode email")
      .populate({
        path: "classId",
        populate: [
          { path: "courseId", select: "name code" },
          { path: "teacherId", select: "fullName teacherCode" },
          { path: "semesterId", select: "name year" },
        ],
      });

    res.json({ success: true, data: enrollments });
  } catch (err) {
    console.error("❌ Lỗi getAllEnrollments:", err);
    res.status(500).json({ message: err.message });
  }
};

// Chi tiết 1 lớp + danh sách sinh viên
exports.getClassSectionDetail = async (req, res) => {
  try {
    let { id } = req.params;
    id = new mongoose.Types.ObjectId(id);

    const classSection = await ClassSection.findById(id)
      .populate("courseId", "code name")
      .populate("teacherId", "teacherCode fullName email")
      .populate("semesterId", "name year");

    if (!classSection) {
      return res.status(404).json({ success: false, message: "Không tìm thấy lớp học phần" });
    }

    const enrollments = await Enrollment.find({ classId: id })
      .populate("studentId", "studentCode fullName email");

    const students = enrollments
      .map(e => e.studentId)
      .filter(s => s !== null);

    res.set("Cache-Control", "no-store");
    res.json({ success: true, classSection, students });
  } catch (err) {
    console.error("❌ Lỗi getClassSectionDetail:", err);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};
