const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

router.post("/", studentController.markAttendance);
router.get("/:studentId", studentController.getAttendance);
router.put("/", studentController.updateAttendance);
router.delete("/", studentController.deleteAttendance);




module.exports = router;  




