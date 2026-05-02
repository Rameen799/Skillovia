const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/skillovia", {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err.message);
    console.log("⚠️  Make sure MongoDB is running on mongodb://127.0.0.1:27017");
    console.log("⚠️  Or update the connection string in config/db.js");
    // Don't exit - let the server start anyway for frontend testing
  }
}

module.exports = connectDB;
