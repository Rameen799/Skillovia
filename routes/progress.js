const express = require("express");
const router = express.Router();
const progressController = require("../controllers/progressController");
const { ensureAuth } = require("../middlewares/authMiddleware");

// API endpoints
router.get("/user", ensureAuth, progressController.getUserProgress);
router.post("/update", ensureAuth, progressController.updateProgress);
router.get("/dashboard-stats", ensureAuth, progressController.getDashboardStats);

module.exports = router;
