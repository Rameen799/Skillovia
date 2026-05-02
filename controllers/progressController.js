const Progress = require("../models/Progress");
const Course = require("../models/Course");
const QuizAttempt = require("../models/QuizAttempt");

exports.getUserProgress = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ success: false, message: "Please login first" });
    }

    const progress = await Progress.find({ userId: req.session.userId })
      .populate("courseId", "title category image");

    res.json({ success: true, progress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ success: false, message: "Please login first" });
    }

    const { courseId, completedRoadmapItem, completedTopic } = req.body;
    
    let progress = await Progress.findOne({ 
      userId: req.session.userId, 
      courseId 
    });

    if (!progress) {
      progress = new Progress({
        userId: req.session.userId,
        courseId,
        percent: 0,
        completedTopics: [],
        completedRoadmapItems: []
      });
    }

    if (completedRoadmapItem !== undefined) {
      if (!progress.completedRoadmapItems.includes(completedRoadmapItem)) {
        progress.completedRoadmapItems.push(completedRoadmapItem);
      }
    }

    if (completedTopic) {
      if (!progress.completedTopics.includes(completedTopic)) {
        progress.completedTopics.push(completedTopic);
      }
    }

    // Calculate progress percentage based on roadmap items
    const course = await Course.findById(courseId);
    if (course && course.roadmap.length > 0) {
      progress.percent = Math.round(
        (progress.completedRoadmapItems.length / course.roadmap.length) * 100
      );
    }

    progress.lastAccessed = new Date();
    await progress.save();

    res.json({ success: true, progress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ success: false, message: "Please login first" });
    }

    const progress = await Progress.find({ userId: req.session.userId })
      .populate("courseId", "title category");
    
    const quizAttempts = await QuizAttempt.find({ userId: req.session.userId });
    
    const totalCourses = progress.length;
    const completedCourses = progress.filter(p => p.percent === 100).length;
    const totalQuizzes = quizAttempts.length;
    const avgScore = quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((sum, a) => sum + (a.score / a.totalQuestions * 100), 0) / quizAttempts.length)
      : 0;

    res.json({
      success: true,
      stats: {
        totalCourses,
        completedCourses,
        totalQuizzes,
        avgScore,
        progress
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
