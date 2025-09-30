const ClassSection = require("../models/ClassSection.model");
const Student = require("../models/Student.model");
const Teacher = require("../models/Teacher.model");
const Enrollment = require("../models/Enrollment.model"); // nhớ import nếu dùng

// ========== Thêm lịch học vào lớp ==========
exports.addScheduleToClass = async (req, res) => {
  try {
    const { classId, type, date, session, period, room, teacherId, subjectName } = req.body;
    if (!classId || !type || !date || !session) 
      return res.status(400).json({ message: "classId, type, date, session required" });

    const cls = await ClassSection.findById(classId);
    if (!cls) return res.status(404).json({ message: "ClassSection not found" });

    // kiểm tra teacherId
    if (teacherId) {
      const t = await Teacher.findById(teacherId);
      if (!t) return res.status(404).json({ message: "Teacher not found" });
    }

    const newSchedule = { type, date, session, period, room, teacherId, subjectName };
    cls.schedule.push(newSchedule);
    await cls.save();

    res.status(201).json(cls.schedule);
  } catch (err) {
    console.error("❌ addScheduleToClass error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ========== Lấy lịch học theo lớp ==========
exports.getSchedulesByClass = async (req, res) => {
  try {
    const { classId } = req.params;
    const cls = await ClassSection.findById(classId)
      .populate("teacherId", "fullName")
      .populate("schedule.teacherId", "fullName");
    if (!cls) return res.status(404).json({ message: "ClassSection not found" });

    res.json(cls.schedule);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ========== Lấy lịch học theo sinh viên ==========
exports.getSchedulesByStudent = async (req, res) => {
  try {
    // lấy studentId từ params hoặc query
    const studentUserId = req.params.studentId || req.query.userId;
    if (!studentUserId) return res.status(400).json({ message: "studentId required" });

    // tìm student theo userId
    const student = await Student.findOne({ userId: studentUserId });
    if (!student) return res.status(404).json({ message: "Student not found" });
    // tìm enrollments
    const enrollments = await Enrollment.find({ studentId: studentUserId }).populate({
    path: "classId",
    populate: [
      { path: "teacherId", select: "fullName" }, // nếu muốn lấy giảng viên lớp
      { path: "schedule.teacherId", select: "fullName" } // lấy giảng viên từng buổi
    ]
  });
    const schedules = [];
    
    console.log(enrollments)
    enrollments.forEach(e => {
      const cls = e.classId;
      if (!cls || !cls.schedule) return;
      cls.schedule.forEach(s => {
        schedules.push({
          classId: cls._id,
          className: cls.classCode,
          ...s.toObject()
        });
      });
    });

    res.json(schedules);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ========== Lấy lịch học theo giảng viên ==========
exports.getSchedulesByTeacher = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const clsList = await ClassSection.find({ "schedule.teacherId": teacherId });

    const schedules = [];
    clsList.forEach(cls => {
      cls.schedule.forEach(s => {
        if (s.teacherId?.toString() === teacherId) {
          schedules.push({
            classId: cls._id,
            className: cls.classCode,
            ...s.toObject()
          });
        }
      });
    });

    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ========== Cập nhật lịch học ==========
exports.updateSchedule = async (req, res) => {
  try {
    const { classId, scheduleIndex } = req.params;
    const updates = req.body;

    const cls = await ClassSection.findById(classId);
    if (!cls) return res.status(404).json({ message: "ClassSection not found" });
    if (!cls.schedule[scheduleIndex]) return res.status(404).json({ message: "Schedule not found" });

    Object.keys(updates).forEach(key => {
      cls.schedule[scheduleIndex][key] = updates[key];
    });

    await cls.save();
    res.json(cls.schedule[scheduleIndex]);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ========== Xóa lịch học ==========
exports.deleteSchedule = async (req, res) => {
  try {
    const { classId, scheduleIndex } = req.params;

    const cls = await ClassSection.findById(classId);
    if (!cls) return res.status(404).json({ message: "ClassSection not found" });
    if (!cls.schedule[scheduleIndex]) return res.status(404).json({ message: "Schedule not found" });

    cls.schedule.splice(scheduleIndex, 1);
    await cls.save();

    res.json({ message: "Schedule deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
