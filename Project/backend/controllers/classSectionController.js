const ClassSection = require("../models/ClassSection.model");
const Course = require("../models/Course.model");
const StudentModel = require("../models/Student.model");
const Teacher = require("../models/Teacher.model");
const Enrollment = require("../models/Enrollment.model");
const Schedule = require("../models/Schedule.model");
const User = require("../models/User.model");
const Grade = require("../models/Grade.model");
// Tạo lớp học phần mới
// Tạo lớp học phần mới
exports.createClassSection = async (req, res) => {
  try {
    const { courseId, teacherId, classCode, semesterId, year, schedule, location, maxStudents, status } = req.body;

    // Validate course
    const course = await Course.findById(courseId);
    if (!course) return res.status(400).json({ message: "Course not found" });

    // Validate teacher nếu có
    let teacher = null;
    if (teacherId) {
      teacher = await Teacher.findById(teacherId);
      if (!teacher) return res.status(400).json({ message: "Teacher not found" });
    }

    const section = new ClassSection({
      courseId,
      teacherId,
      classCode,
      semesterId,
      year,
      schedule,
      location,
      maxStudents,
      status: status || "open", // ✅ thêm status khi tạo mới
    });

    await section.save();
    const populatedSection = await section.populate([
      { path: "courseId", select: "name code" },
      { path: "teacherId", select: "fullName teacherCode" }
    ]);
    res.status(201).json(populatedSection);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Lấy danh sách tất cả lớp học phần
exports.getAllClassSections = async (req, res) => {
  try {
    const sections = await ClassSection.find()
      .populate("courseId", "name code")
      .populate("teacherId", "fullName teacherCode")
      .populate("semesterId", "name year currentStudents maxStudents");
    res.json(sections);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Lấy lớp học phần theo ID
exports.getClassSectionById = async (req, res) => {
  try {
    const section = await ClassSection.findById(req.params.id)
      .populate("courseId", "name code")
      .populate("teacherId", "fullName teacherCode");
    if (!section) return res.status(404).json({ message: "ClassSection not found" });
    res.json(section);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Cập nhật lớp học phần
exports.updateClassSection = async (req, res) => {
  try {
    const section = await ClassSection.findById(req.params.id);
    if (!section) return res.status(404).json({ message: "ClassSection not found" });

    const { courseId, teacherId, classCode, semesterId, year, schedule, location, maxStudents, status } = req.body;

    // Validate course và teacher nếu thay đổi
    if (courseId && courseId !== section.courseId.toString()) {
      const course = await Course.findById(courseId);
      if (!course) return res.status(400).json({ message: "Course not found" });
      section.courseId = courseId;
    }

    if (teacherId && teacherId !== section.teacherId?.toString()) {
      const teacher = await Teacher.findById(teacherId);
      if (!teacher) return res.status(400).json({ message: "Teacher not found" });
      section.teacherId = teacherId;
    }

    // Update các trường còn lại
    if (classCode) section.classCode = classCode;
    if (semesterId) section.semesterId = semesterId;
    if (year) section.year = year;
    if (schedule) section.schedule = schedule;
    if (location) section.location = location;
    if (maxStudents) section.maxStudents = maxStudents;
    if (status !== undefined) section.status = status;

    section.updatedAt = Date.now();
    await section.save();

    await section.populate([
      { path: "courseId", select: "name code" },
      { path: "teacherId", select: "fullName teacherCode" }
    ]);

res.json(section);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Xóa lớp học phần
exports.deleteClassSection = async (req, res) => {
  try {
    const section = await ClassSection.findByIdAndDelete(req.params.id);
    if (!section) return res.status(404).json({ message: "ClassSection not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
// controllers/classSectionController.js
exports.getClassSectionsForStudent = async (req, res) => {
  try {
    const studentId = req.query.studentId;
    if (!studentId) return res.status(400).json({ message: "StudentId required" });

    // studentId ở đây là id của User
    const student = await StudentModel.findOne({ userId: studentId });
    if (!student) return res.status(404).json({ message: "Student not found" });

    console.log("student.majorId:", student.majorId.toString());

    const sections = await ClassSection.find()
      .populate({
        path: "courseId",
        select: "name code majorId",
      })
      .populate("teacherId", "fullName teacherCode")
      .populate("semesterId", "name year");

    sections.forEach(cls => {
      console.log(
        "cls.classCode:", cls.classCode,
        "cls.courseId.majorId:", cls.courseId?.majorId?.toString()
      );
    });

    const filteredSections = sections.filter(cls => {
      if (!cls.courseId || !cls.courseId.majorId) return false;
      return cls.courseId.majorId.toString() === student.majorId.toString();
    });

    console.log("filteredSections:", filteredSections.map(s => s.classCode));

    res.json(filteredSections);

  } catch (err) {
    console.error("Error in getClassSectionsForStudent:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getClassSectionsForTeacher = async (req, res) => {
  try {
    const { teacherId } = req.query;
    if (!teacherId) return res.status(400).json({ message: "teacherId required" });

    const sections = await ClassSection.find({ teacherId })
      .populate("courseId", "name code")
      .populate("semesterId", "name year");

    res.json(sections);
  } catch (err) {
    console.error("❌ Error getClassSectionsForTeacher:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getClassSectionDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const classSection = await ClassSection.findById(id)
      .populate("courseId", "code name")
      .populate("teacherId", "fullName email teacherCode")
      .populate("semesterId", "name year");

    if (!classSection) {
      return res.status(404).json({ success: false, message: "Không tìm thấy lớp học phần" });
    }

    // Lấy danh sách enrollment
    const enrollments = await Enrollment.find({ classId: id }).populate("studentId", "username email role");

    const students = [];
    for (const e of enrollments) {
      if (!e.studentId) continue;

      const student = await StudentModel.findOne({ userId: e.studentId._id }).lean();
      if (!student) continue;

      // Lấy điểm của student
      const grade = await Grade.findOne({ studentId: student._id, classId: id }).lean();
      student.scores = grade?.scores || { attendance: "", oral: "", midterm: "", final: "", other: "", total: 0 };

      students.push(student);
    }

    res.json({ success: true, classSection, students });
  } catch (err) {
    console.error("❌ Lỗi getClassSectionDetail:", err);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};


exports.getOpenClassSectionsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    if (!courseId) return res.status(400).json({ message: "CourseId required" });

    const sections = await ClassSection.find({ courseId, status: "open" })
      .populate("courseId", "name code")
      .populate("teacherId", "fullName teacherCode")
      .populate("semesterId", "name year");

    res.json(sections);
  } catch (err) {
    console.error("Error in getOpenClassSectionsByCourse:", err);
    res.status(500).json({ message: "Server error" });
  }
};
exports.getTeacherSchedule = async (req, res) => {
  try {
    const { teacherId } = req.query;
    if (!teacherId) return res.status(400).json({ message: "teacherId required" });

    const schedule = await Schedule.find({ teacherId })
      .populate("classId", "classCode courseId")
      .populate("teacherId", "fullName")
      .lean(); // trả về plain object, dễ xử lý frontend

    res.json(schedule); // luôn trả về mảng
  } catch (err) {
    console.error("❌ Error getTeacherSchedule:", err);
    res.status(500).json({ message: "Server error" });
  }
};
exports.getStudentWeeklySchedule = async (req, res) => {
  try {
    const studentId = req.query.studentId;
    if (!studentId) return res.status(400).json({ message: "studentId required" });

    // Lấy thông tin sinh viên
    const student = await StudentModel.findOne({ userId: studentId });
    if (!student) return res.status(404).json({ message: "Student not found" });
    // Lấy danh sách lớp sinh viên đăng ký
    const enrollments = await Enrollment.find({ studentId: student._id }).populate("classId");
    const classIds = enrollments.map(e => e.classId?._id).filter(Boolean);
    
    console.log(classIds)
    // Lấy lịch theo classId
    const schedule = await Schedule.find({ classId: { $in: classIds } })
      .populate("classId", "classCode teacherId")
      .populate("teacherId", "fullName")
      .lean();

    // map dữ liệu cho FE
    const result = schedule.map(s => ({
      _id: s._id,
      className: s.classId?.classCode,
      subjectName: s.subjectName,
      type: s.type,
      date: s.date,
      session: s.session,
      period: s.period,
      room: s.room,
      teacher: s.teacherId?.fullName || "Chưa phân công"
    }));

    res.json(result);
  } catch (err) {
    console.error("❌ Error getStudentWeeklySchedule:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateStudentScores = async (req, res) => {
  try {
    const { classId } = req.params;
    const scoreUpdates = req.body; // [{ studentId, scores: {attendance, oral, midterm, final, other} }]

    if (!scoreUpdates || !Array.isArray(scoreUpdates)) {
      return res.status(400).json({ message: "Invalid payload" });
    }

    const classSection = await ClassSection.findById(classId);
    if (!classSection) return res.status(404).json({ message: "Class not found" });

    const courseId = classSection.courseId;
    const results = [];

    const safeNumber = (val) => (val == null || val === "" ? 0 : Number(val));

    for (const item of scoreUpdates) {
      const { studentId, scores } = item;
      if (!studentId || !scores) continue;

      // Chuyển giá trị rỗng thành 0 và ép kiểu Number
      const attendance = safeNumber(scores.attendance);
      const oral       = safeNumber(scores.oral);
      const midterm    = safeNumber(scores.midterm);
      const final      = safeNumber(scores.final);
      const other      = safeNumber(scores.other);

      // Tính tổng theo tỉ trọng: attendance 10%, oral 10%, midterm 30%, final 40%, other 10%
      const total = Math.round((attendance*0.1 + oral*0.1 + midterm*0.3 + final*0.4 + other*0.1)*100)/100;

      const gradeData = {
        studentId,
        classId,
        courseId,
        scores: { attendance, oral, midterm, final, other, total },
      };

      // Upsert grade
      const grade = await Grade.findOneAndUpdate(
        { studentId, classId },
        gradeData,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );

      results.push(grade);
    }

    res.json({ message: "Scores updated successfully", results });
  } catch (err) {
    console.error("❌ Error updating scores:", err);
    res.status(500).json({ message: "Server error" });
  }
};