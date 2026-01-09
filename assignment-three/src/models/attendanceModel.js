const db = require("../config/db");

//Insert Student attendance
exports.insertStudentAttendance = (data) => {
  return db.query(
    `INSERT INTO student_attendance
     (student_id, subject_id, attendance_date, status)
     VALUES ($1, $2, $3, $4)`,
    [data.student_id, data.subject_id, data.attendance_date, data.status]
  );
};

//Insert Teacher attendance
exports.insertTeacherAttendance = (data) => {
  return db.query(
    `INSERT INTO teacher_attendance
     (teacher_id, attendance_date, status)
     VALUES ($1, $2, $3)`,
    [data.teacher_id, data.attendance_date, data.status]
  );
};

//Insert Staff attendance
exports.insertStaffAttendance = (data) => {
  return db.query(
    `INSERT INTO staff_attendance
     (staff_id, attendance_date, status)
     VALUES ($1, $2, $3)`,
    [data.staff_id, data.attendance_date, data.status]
  );
};

//Get Student attendance
exports.getStudentAttendance = (studentId) => {
  return db.query(
    `SELECT
        sa.attendance_date,
        sa.status,
        sub.subject_name
     FROM student_attendance sa
     JOIN subject sub ON sa.subject_id = sub.subject_id
     WHERE sa.student_id = $1
     ORDER BY sa.attendance_date`,
    [studentId]
  );
};
// GET teacher attendance
exports.getTeacherAttendance = (teacherId) => {
  return db.query(
    `SELECT attendance_date, status
     FROM teacher_attendance
     WHERE teacher_id = $1
     ORDER BY attendance_date`,
    [teacherId]
  );
};

// GET staff attendance
exports.getStaffAttendance = (staffId) => {
  return db.query(
    `SELECT attendance_date, status
     FROM staff_attendance
     WHERE staff_id = $1
     ORDER BY attendance_date`,
    [staffId]
  );
};

// GET subject-wise attendance
exports.getSubjectAttendance = (subjectId) => {
  return db.query(
    `SELECT
        s.name AS student_name,
        sa.attendance_date,
        sa.status
     FROM student_attendance sa
     JOIN student s ON sa.student_id = s.student_id
     WHERE sa.subject_id = $1
     ORDER BY sa.attendance_date`,
    [subjectId]
  );
};

// UPDATE student attendance (by student + subject + date)
exports.updateStudentAttendance = (data) => {
  return db.query(
    `UPDATE student_attendance
     SET status = $4
     WHERE student_id = $1
       AND subject_id = $2
       AND attendance_date = $3`,
    [data.student_id, data.subject_id, data.attendance_date, data.status]
  );
};

// UPDATE teacher attendance (by teacher + date)
exports.updateTeacherAttendance = (data) => {
  return db.query(
    `UPDATE teacher_attendance
     SET status = $3
     WHERE teacher_id = $1
       AND attendance_date = $2`,
    [data.teacher_id, data.attendance_date, data.status]
  );
};

// UPDATE staff attendance (by staff + date)
exports.updateStaffAttendance = (data) => {
  return db.query(
    `UPDATE staff_attendance
     SET status = $3
     WHERE staff_id = $1
       AND attendance_date = $2`,
    [data.staff_id, data.attendance_date, data.status]
  );
};

// DELETE student attendance
exports.deleteStudentAttendance = (data) => {
  return db.query(
    `DELETE FROM student_attendance
     WHERE student_id = $1
       AND subject_id = $2
       AND attendance_date = $3`,
    [data.student_id, data.subject_id, data.attendance_date]
  );
};

// DELETE teacher attendance
exports.deleteTeacherAttendance = (data) => {
  return db.query(
    `DELETE FROM teacher_attendance
     WHERE teacher_id = $1
       AND attendance_date = $2`,
    [data.teacher_id, data.attendance_date]
  );
};

// DELETE staff attendance
exports.deleteStaffAttendance = (data) => {
  return db.query(
    `DELETE FROM staff_attendance
     WHERE staff_id = $1
       AND attendance_date = $2`,
    [data.staff_id, data.attendance_date]
  );
};



