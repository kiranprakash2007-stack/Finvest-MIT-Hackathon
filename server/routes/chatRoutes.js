const express = require("express");
const router = express.Router();
const { saveChat, getChat } = require("../controllers/chatController");

// Health check
router.get("/health", (req, res) => {
  res.json({ status: "ok", service: "FinVest AI Server v1.0" });
});

// Chat endpoints
router.post("/chat", saveChat);
router.get("/chat/:sessionId", getChat);

module.exports = router;
