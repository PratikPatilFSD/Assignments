const express = require("express");
const router = express.Router();
const teacherController = require("../controllers/teacherController");

router.post("/", teacherController.markAttendance);
router.get("/:teacherId", teacherController.getAttendance);
router.put("/", teacherController.updateAttendance);
router.delete("/", teacherController.deleteAttendance);




module.exports = router;

