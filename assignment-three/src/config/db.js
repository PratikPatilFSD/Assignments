const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Attendance",
  password: "Pratik@2610",
  port: 5432
});

pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.log("DB connection error:", err);
  } else {
    console.log("DB Connected");
  }
});

module.exports = pool;
