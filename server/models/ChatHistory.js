const mongoose = require("mongoose");

// Chat history schema — persists chatbot sessions for demo
const chatHistorySchema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  messages: [
    {
      role:      { type: String, enum: ["user", "ai"], required: true },
      content:   { type: String, required: true },
      timestamp: { type: Date, default: Date.now },
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ChatHistory", chatHistorySchema);
