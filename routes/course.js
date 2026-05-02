const express = require("express");
const router = express.Router();
const courseController = require("../controllers/courseController");
const { ensureAuth } = require("../middlewares/authMiddleware");




// API endpoints
router.get("/", courseController.getAllCourses);
router.get("/:id", courseController.getCourseById);
router.post("/:id/start", ensureAuth, courseController.startCourse);

module.exports = router;
