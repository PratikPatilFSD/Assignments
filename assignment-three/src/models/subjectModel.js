const db = require("../config/db");

//Add Subject
exports.addSubject = (data) => {
  return db.query(
    "INSERT INTO subject (subject_name, teacher_id) VALUES ($1, $2)",
    [data.subject_name, data.teacher_id]
  );
};
