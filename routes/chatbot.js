const express = require("express");
const router = express.Router();
const chatbotController = require("../controllers/chatbotController");
const { ensureAuth } = require("../middlewares/authMiddleware");

// API endpoint
router.post("/chat", ensureAuth, chatbotController.chat);

module.exports = router;

