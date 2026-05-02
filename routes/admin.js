const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { ensureAuth, adminOnly } = require("../middlewares/authMiddleware");

// API endpoints
router.get("/users", ensureAuth, adminOnly, adminController.getUsers);
router.get("/stats", ensureAuth, adminOnly, adminController.getStats);

module.exports = router;

