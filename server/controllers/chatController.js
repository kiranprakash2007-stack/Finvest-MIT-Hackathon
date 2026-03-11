const ChatHistory = require("../models/ChatHistory");
const User = require("../models/User");

/**
 * POST /api/chat
 * Saves the user message + AI response to MongoDB.
 * The actual AI inference happens client-side via Chrome built-in AI (Gemini Nano).
 * This endpoint just persists the conversation.
 */
const saveChat = async (req, res) => {
  try {
    const { sessionId, userMessage, aiResponse, financialProfile } = req.body;

    if (!userMessage || !aiResponse) {
      return res.status(400).json({ error: "userMessage and aiResponse are required" });
    }

    // Upsert user profile if financial data provided
    let userId = null;
    if (financialProfile && financialProfile.salary) {
      const user = await User.findOneAndUpdate(
        { salary: financialProfile.salary, age: financialProfile.age },
        { ...financialProfile, updatedAt: Date.now() },
        { upsert: true, new: true }
      );
      userId = user._id;
    }

    // Find or create chat session
    let chat;
    if (sessionId) {
      chat = await ChatHistory.findById(sessionId);
    }

    if (!chat) {
      chat = new ChatHistory({ userId, messages: [] });
    }

    // Append messages
    chat.messages.push(
      { role: "user", content: userMessage },
      { role: "ai", content: aiResponse }
    );

    if (userId) chat.userId = userId;
    await chat.save();

    res.json({
      success: true,
      sessionId: chat._id,
      messageCount: chat.messages.length,
    });
  } catch (error) {
    console.error("Chat save error:", error);
    res.status(500).json({ error: "Failed to save chat history" });
  }
};

/**
 * GET /api/chat/:sessionId
 * Retrieve chat history for a session
 */
const getChat = async (req, res) => {
  try {
    const chat = await ChatHistory.findById(req.params.sessionId);
    if (!chat) return res.status(404).json({ error: "Session not found" });
    res.json(chat);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve chat" });
  }
};

module.exports = { saveChat, getChat };
