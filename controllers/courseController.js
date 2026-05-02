const Course = require("../models/Course");
const Progress = require("../models/Progress");



exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json({ success: true, courses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    
    // Get user progress if logged in
    let progress = null;
    if (req.session.userId) {
      progress = await Progress.findOne({ 
        userId: req.session.userId, 
        courseId: req.params.id 
      });
    }
    
    res.json({ success: true, course, progress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.startCourse = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ success: false, message: "Please login first" });
    }

    const courseId = req.params.id;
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
      await progress.save();
    }

    progress.lastAccessed = new Date();
    await progress.save();

    res.json({ success: true, message: "Course started", progress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
