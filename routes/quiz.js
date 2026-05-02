const express = require("express");
const router = express.Router();
const quizController = require("../controllers/quizController");
const { ensureAuth } = require("../middlewares/authMiddleware");

// API endpoints
router.get("/course/:courseId", ensureAuth, quizController.getQuizByCourse);
router.post("/submit", ensureAuth, quizController.submitQuiz);
router.get("/results/:courseId", ensureAuth, quizController.getQuizResults);

module.exports = router;
