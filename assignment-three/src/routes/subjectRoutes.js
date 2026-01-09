const express = require("express");
const router = express.Router();
const subjectController = require("../controllers/subjectController");

router.post("/", subjectController.createSubject);
router.get("/:subjectId", subjectController.getSubjectAttendance);




module.exports = router; 
