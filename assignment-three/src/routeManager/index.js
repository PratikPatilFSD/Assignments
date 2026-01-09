const studentRoutes = require("../routes/studentAttendance");
const teacherRoutes = require("../routes/teacherAttendance");
const staffRoutes = require("../routes/staffAttendance");
const subjectRoutes = require("../routes/subjectRoutes");

module.exports = (app) => {
  app.use("/attendance/student", studentRoutes);
  app.use("/attendance/teacher", teacherRoutes);
  app.use("/attendance/staff", staffRoutes);
  app.use("/attendance/subject", subjectRoutes);
};

