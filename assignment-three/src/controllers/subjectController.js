const subjectModel = require("../models/subjectModel");
const attendanceService = require("../services/attendanceService");

//CREATE SUBJECT
 
exports.createSubject = async (req, res) => {
  const { subject_name, teacher_id } = req.body;

  // REQUEST BODY VALIDATION
  if (!subject_name || !teacher_id) {
    return res.status(400).json({
      error: "subject_name and teacher_id are required"
    });
  }

  if (typeof subject_name !== "string" || subject_name.trim() === "") {
    return res.status(400).json({
      error: "subject_name must be a non-empty string"
    });
  }

  try {
    await subjectModel.addSubject(req.body);
    res.status(201).json({
      message: "Subject created successfully"
    });
  } catch (err) {
    res.status(500).json({
      error: "Failed to create subject",
      details: err.message
    });
  }
};

// GET SUBJECT-WISE ATTENDANCE
exports.getSubjectAttendance = async (req, res) => {
  const { subjectId } = req.params;

  // ✅ PARAM VALIDATION
  if (!subjectId) {
    return res.status(400).json({
      error: "subjectId is required"
    });
  }

  if (isNaN(subjectId)) {
    return res.status(400).json({
      error: "subjectId must be a number"
    });
  }

  try {
    const result = await attendanceService.getSubjectAttendance(subjectId);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch subject attendance",
      details: err.message
    });
  }
};
