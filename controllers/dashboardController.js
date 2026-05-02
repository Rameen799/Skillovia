exports.getDashboard = async (req, res) => {
  const courseId = req.params.courseId;
  const userId = req.session.userId;

  const course = await Course.findById(courseId);
  const progress = await Progress.findOne({ userId, courseId }) || { percent: 0 };
  const suggestions = await Suggestion.find({ courseId });

  res.render("dashboard", {
    course,
    progress,
    suggestions,
    youtubeLinks: course.youtubeLinks,
    roadmap: course.roadmap,
    outline: course.outline
  });
};

exports.updateProgress = async (req, res) => {
  const { courseId } = req.params;
  const { percent } = req.body;
  const userId = req.session.userId;

  await Progress.findOneAndUpdate(
    { userId, courseId },
    { percent },
    { upsert: true, new: true }
  );

  res.redirect(`/dashboard/${courseId}`);
};
