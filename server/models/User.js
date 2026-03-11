const mongoose = require("mongoose");

// User profile schema — stores financial details submitted via chatbot
const userSchema = new mongoose.Schema({
  name:            { type: String, default: "Anonymous" },
  email:           { type: String, default: "" },
  salary:          { type: Number },
  age:             { type: Number },
  monthlyExpenses: { type: Number },
  savings:         { type: Number },
  riskAppetite:    { type: String, enum: ["low", "moderate", "high"], default: "moderate" },
  goals:           { type: String },
  liabilities:     { type: Number, default: 0 },
  createdAt:       { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);
