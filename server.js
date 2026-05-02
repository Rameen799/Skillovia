const express = require("express");
const path = require("path");

require('dotenv').config();
const session = require("express-session");
const connectDB = require("./config/db");

// routes
const authRoutes = require("./routes/auth");
const courseRoutes = require("./routes/course");
const quizRoutes = require("./routes/quiz");
const progressRoutes = require("./routes/progress");
const adminRoutes = require("./routes/admin");
const chatbotRoutes = require("./routes/chatbot");

const app = express();
 
// Connect to database (non-blocking)
// Connect to database FIRST, then start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📝 Make sure MongoDB is running for full functionality`);
    console.log(`🌐 Open http://localhost:${PORT} in your browser`);
  });
}).catch(err => {
  console.error("Database connection failed:", err);
  process.exit(1);
});

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📝 Make sure MongoDB is running for full functionality`);
    console.log(`🌐 Open http://localhost:${PORT} in your browser`);
  });
}).catch(err => {
  console.error("Database connection failed:", err);
  process.exit(1);
});

// middlewares 
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: process.env.SESSION_SECRET || "skillovia-secret-key-change-in-production",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/chatbot", chatbotRoutes);

// Serve HTML pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "register.html"));
});

app.get("/courses", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "courses.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

// 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "index.html"));
});

// Error handling middleware (must be last)
app.use((err, req, res, next) => {
  console.error("Error:", err);
  if (req.path.startsWith('/api/')) {
    res.status(500).json({ success: false, message: "Internal server error" });
  } else {
    res.status(500).send("Internal server error");
  }
});

