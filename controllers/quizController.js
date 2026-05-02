const Quiz = require("../models/Quiz");
const QuizAttempt = require("../models/QuizAttempt");

exports.getQuizByCourse = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ courseId: req.params.courseId });
    if (!quiz) {
      return res.status(404).json({ success: false, message: "Quiz not found for this course" });
    }
    
    // Don't send correct answers to client
    const quizData = {
      _id: quiz._id,
      courseId: quiz.courseId,
      title: quiz.title,
      questions: quiz.questions.map(q => ({
        question: q.question,
        options: q.options
      }))
    };
    
    res.json({ success: true, quiz: quizData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ success: false, message: "Please login first" });
    }

    const { quizId, courseId, answers } = req.body;
    const quiz = await Quiz.findById(quizId);
    
    if (!quiz) {
      return res.status(404).json({ success: false, message: "Quiz not found" });
    }

    let score = 0;
    const detailedAnswers = quiz.questions.map((q, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === q.correctAnswer;
      if (isCorrect) score++;
      
      return {
        questionIndex: index,
        selectedAnswer: userAnswer,
        isCorrect,
        explanation: q.explanation
      };
    });

    const attempt = new QuizAttempt({
      userId: req.session.userId,
      quizId,
      courseId,
      score,
      totalQuestions: quiz.questions.length,
      answers: detailedAnswers
    });
    await attempt.save();

    res.json({ 
      success: true, 
      score, 
      totalQuestions: quiz.questions.length,
      percentage: Math.round((score / quiz.questions.length) * 100),
      answers: detailedAnswers
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getQuizResults = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ success: false, message: "Please login first" });
    }

    const attempts = await QuizAttempt.find({ 
      userId: req.session.userId,
      courseId: req.params.courseId
    }).sort({ completedAt: -1 }).populate("quizId", "title");

    res.json({ success: true, attempts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
