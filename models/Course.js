const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { type: String, enum: ["AI", "Web Development", "Cloud Computing"], required: true },
  image: String,
  roadmap: [{
    title: String,
    description: String,
    order: Number,
    completed: { type: Boolean, default: false }
  }],
  lessons: [{
    title: String,
    content: String,
    youtubeLinks: [{ name: String, url: String }],
    outline: [String]
  }],
  roadmapImage: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Course", courseSchema);
