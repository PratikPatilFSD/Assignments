const attendanceModel = require("../models/attendanceModel");

// Mark Attendance
exports.markStudentAttendance = (data) => {
  return attendanceModel.insertStudentAttendance(data);
};

exports.markTeacherAttendance = (data) => {
  return attendanceModel.insertTeacherAttendance(data);
};

exports.markStaffAttendance = (data) => {
  return attendanceModel.insertStaffAttendance(data);
};

// Get Attendance
exports.getStudentAttendance = (studentId) => {
  return attendanceModel.getStudentAttendance(studentId);
};

exports.getTeacherAttendance = (teacherId) => {
  return attendanceModel.getTeacherAttendance(teacherId);
};

exports.getStaffAttendance = (staffId) => {
  return attendanceModel.getStaffAttendance(staffId);
};

exports.getSubjectAttendance = (subjectId) => {
  return attendanceModel.getSubjectAttendance(subjectId);
};

exports.getSubjectAttendance = (subjectId) => {
  return attendanceModel.getSubjectAttendance(subjectId);
};

// Update Attendance
exports.updateStudentAttendance = (data) => {
  return attendanceModel.updateStudentAttendance(data);
};

exports.updateTeacherAttendance = (data) => {
  return attendanceModel.updateTeacherAttendance(data);
};

exports.updateStaffAttendance = (data) => {
  return attendanceModel.updateStaffAttendance(data);
};

// Delete Attendance
exports.deleteStudentAttendance = (data) => {
  return attendanceModel.deleteStudentAttendance(data);
};

exports.deleteTeacherAttendance = (data) => {
  return attendanceModel.deleteTeacherAttendance(data);
};

exports.deleteStaffAttendance = (data) => {
  return attendanceModel.deleteStaffAttendance(data);
};




