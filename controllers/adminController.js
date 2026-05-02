const User = require("../models/User");
const Progress = require("../models/Progress");
const QuizAttempt = require("../models/QuizAttempt");
const Course = require("../models/Course");

exports.getUsers = async (req, res) => {
  try {
    if (req.session.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const users = await User.find().select("-password");
    const userStats = await Promise.all(
      users.map(async (user) => {
        const progress = await Progress.find({ userId: user._id });
        const quizAttempts = await QuizAttempt.find({ userId: user._id });
        return {
          ...user.toObject(),
          coursesEnrolled: progress.length,
          quizzesCompleted: quizAttempts.length,
          lastActive: progress.length > 0 
            ? progress.sort((a, b) => b.lastAccessed - a.lastAccessed)[0].lastAccessed 
            : user.createdAt
        };
      })
    );

    res.json({ success: true, users: userStats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    if (req.session.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const totalUsers = await User.countDocuments();
    const totalCourses = await Course.countDocuments();
    const totalProgress = await Progress.countDocuments();
    const totalQuizAttempts = await QuizAttempt.countDocuments();
    const activeUsers = await Progress.distinct("userId").then(ids => ids.length);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalCourses,
        totalProgress,
        totalQuizAttempts,
        activeUsers
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
