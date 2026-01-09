const express = require("express");
const router = express.Router();
const staffController = require("../controllers/staffController");

router.post("/", staffController.markAttendance);
router.get("/:staffId", staffController.getAttendance);
router.put("/", staffController.updateAttendance);
router.delete("/", staffController.deleteAttendance);




module.exports = router;
