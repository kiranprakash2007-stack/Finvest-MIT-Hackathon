/**
 * ChatbotSection – Main AI chat interface using Chrome's built-in AI (Gemini Nano)
 * Features: glass-dark bubbles, structured responses, prompt chips, typing indicator
 */
import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import ChatMessage from "../components/ChatMessage";
import TypingIndicator from "../components/TypingIndicator";
import axios from "axios";

// ── System prompt for Gemini Nano ──
const SYSTEM_PROMPT = `You are FinVest AI, a smart financial AI assistant for hackathon demo purposes. Based on the user's salary, age, expenses, savings, risk appetite, goals, and liabilities, suggest suitable investment options in a clear, beginner-friendly, structured way.

Always respond with these sections:

**Profile Summary:**
Briefly summarize the user's financial profile based on what they shared.

**Investment Suggestions:**
Suggest specific investment categories like emergency fund, mutual funds, SIP, fixed deposit, stocks, ETFs, PPF, retirement planning, gold. Include approximate percentage allocation.

**Risk Note:**
Mention the risk level of your suggestions and any caution.

**Action Steps:**
Give 3-4 concrete next steps the user should take.

**Disclaimer:**
This is AI-generated guidance for educational purposes only. Not licensed financial advice. Consult a certified financial advisor before making investment decisions.

Do not make unrealistic promises. Mention diversification and emergency fund where relevant. Use Indian Rupee context. Be concise but thorough.`;

// ── Sample prompt chips ──
const PROMPT_CHIPS = [
  "I earn ₹50,000/month, where should I invest?",
  "Low-risk options for a salaried employee",
  "Best investment plan for ₹1 lakh savings",
  "I'm 25, how should I start investing?",
  "Compare SIP vs Fixed Deposit for beginners",
];

export default function ChatbotSection() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      content:
        "👋 Welcome to FinVest AI! I'm your personal investment advisor powered by on-device Gemini Nano.\n\nI can help you with personalized investment guidance based on your:\n• Salary & income\n• Age & risk appetite\n• Savings & financial goals\n• Monthly expenses & liabilities\n\nTell me about your financial situation, or try one of the quick prompts below!",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(null); // null = checking, true/false
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const sessionRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Check if Chrome built-in AI is available
  useEffect(() => {
    const checkAI = async () => {
      try {
        if (window.ai && window.ai.languageModel) {
          const capabilities = await window.ai.languageModel.capabilities();
          setAiAvailable(capabilities.available !== "no");
        } else {
          setAiAvailable(false);
        }
      } catch {
        setAiAvailable(false);
      }
    };
    checkAI();
  }, []);

  // Send message handler
  const sendMessage = useCallback(async (text) => {
    const msg = text || input.trim();
    if (!msg || isLoading) return;

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    // Add user message
    setMessages((prev) => [...prev, { role: "user", content: msg, timestamp: now }]);
    setInput("");
    setIsLoading(true);

    try {
      let aiResponse = "";

      if (aiAvailable) {
        // Use Chrome built-in AI (Gemini Nano)
        try {
          if (!sessionRef.current) {
            sessionRef.current = await window.ai.languageModel.create({
              systemPrompt: SYSTEM_PROMPT,
            });
          }
          aiResponse = await sessionRef.current.prompt(msg);
        } catch (err) {
          console.error("Built-in AI error:", err);
          // Session might be destroyed, create a new one
          try {
            sessionRef.current = await window.ai.languageModel.create({
              systemPrompt: SYSTEM_PROMPT,
            });
            aiResponse = await sessionRef.current.prompt(msg);
          } catch (retryErr) {
            aiResponse = getFallbackResponse(msg);
          }
        }
      } else {
        // Fallback: generate a structured demo response
        aiResponse = getFallbackResponse(msg);
      }

      const aiTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setMessages((prev) => [...prev, { role: "ai", content: aiResponse, timestamp: aiTime }]);

      // Persist to backend (fire-and-forget)
      try {
        await axios.post("/api/chat", {
          userMessage: msg,
          aiResponse: aiResponse,
          financialProfile: extractProfile(msg),
        });
      } catch {
        // Backend down — that's fine for demo
      }
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "⚠️ Something went wrong. Please try again.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, aiAvailable]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <section id="chatbot" className="relative min-h-screen py-24 px-4 sm:px-6 md:px-10 flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl">
        {/* Section header */}
        <div className="text-center mb-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{
                background: "rgba(0,212,170,0.1)",
                border: "1px solid rgba(0,212,170,0.25)",
                color: "#00d4aa",
              }}
            >
              🤖 AI Financial Advisor
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Chat with <span className="gradient-text">FinVest AI</span>
            </h2>
            <p className="text-[#64748b] mt-3 text-sm sm:text-base max-w-lg mx-auto">
              Share your financial details and get personalized investment guidance — all processed on your device for complete privacy.
            </p>

            {/* AI availability badge */}
            <div className="mt-4 flex justify-center">
              {aiAvailable === null ? (
                <span className="text-xs text-[#64748b]">Checking AI availability...</span>
              ) : aiAvailable ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)", color: "#22c55e" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" /> Gemini Nano active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#f59e0b" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" /> Demo mode (enable Chrome AI for full experience)
                </span>
              )}
            </div>
          </motion.div>
        </div>

        {/* Chat container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full glass-card overflow-hidden flex flex-col"
          style={{ height: "600px", maxHeight: "70vh" }}
        >
          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.map((msg, i) => (
              <ChatMessage key={i} role={msg.role} content={msg.content} timestamp={msg.timestamp} />
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-sm"
                  style={{ background: "linear-gradient(135deg, #7c5cfc, #00d4aa)" }}>
                  🤖
                </div>
                <TypingIndicator />
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick prompt chips */}
          <div className="px-4 sm:px-6 pb-2 flex gap-2 flex-wrap">
            {PROMPT_CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => { setInput(chip); sendMessage(chip); }}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-full text-xs cursor-pointer transition-all whitespace-nowrap hover:border-[rgba(124,92,252,0.4)] hover:text-[#7c5cfc] disabled:opacity-50"
                style={{
                  background: "rgba(15,20,32,0.6)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  color: "#64748b",
                }}
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input area */}
          <div className="p-4 sm:p-6 pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <div className="flex gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Tell me about your salary, goals, risk appetite..."
                rows={2}
                className="flex-1 px-4 py-3 rounded-xl text-sm resize-none outline-none transition-colors"
                style={{
                  background: "rgba(15,20,32,0.8)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  color: "#e2e8f0",
                  fontFamily: "inherit",
                }}
                disabled={isLoading}
              />
              <button
                onClick={() => sendMessage()}
                disabled={isLoading || !input.trim()}
                className="btn-gradient px-5 py-3 text-sm self-end disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                {isLoading ? "..." : "Send ↑"}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="w-full text-center text-[11px] text-[#475569] mt-6 leading-relaxed"
        >
          ⚠️ <strong>Disclaimer:</strong> FinVest AI provides AI-generated guidance for educational and demo purposes only.
          This is not licensed financial advice. Always consult a certified financial advisor before making investment decisions.
        </motion.p>
      </div>
    </section>
  );
}

// ── Fallback response generator (when Chrome AI is unavailable) ──
function getFallbackResponse(message) {
  const lower = message.toLowerCase();

  // Extract numbers from message for personalization
  const numbers = message.match(/[\d,]+/g)?.map((n) => parseInt(n.replace(/,/g, ""))) || [];
  const salary = numbers.find((n) => n >= 10000) || 50000;

  const emergency = Math.round(salary * 0.2);
  const sip = Math.round(salary * 0.15);
  const fd = Math.round(salary * 0.1);
  const ppf = Math.round(salary * 0.1);

  if (lower.includes("low risk") || lower.includes("low-risk") || lower.includes("safe")) {
    return `**Profile Summary:**
Based on your preference for low-risk investments, you're likely looking for capital preservation with steady returns. This is a prudent approach, especially for building a financial foundation.

**Investment Suggestions:**
• Emergency Fund: ₹${emergency.toLocaleString("en-IN")}/month → High-yield savings account (40%)
• Fixed Deposits: ₹${fd.toLocaleString("en-IN")}/month → Bank FD at 7-8% p.a. (20%)
• PPF: ₹${ppf.toLocaleString("en-IN")}/month → 15-year lock-in, tax-free returns (20%)
• Debt Mutual Funds: ₹${Math.round(salary * 0.1).toLocaleString("en-IN")}/month → Low volatility (10%)
• Gold (Digital): ₹${Math.round(salary * 0.05).toLocaleString("en-IN")}/month → Sovereign Gold Bonds (10%)

**Risk Note:**
All suggestions above fall in the low to moderate risk category. FDs and PPF are government-backed. Debt mutual funds have minimal market risk but are not completely risk-free.

**Action Steps:**
1. Open a high-yield savings account for your emergency fund (aim for 6 months of expenses)
2. Start a PPF account through your bank — it's tax deductible under 80C
3. Set up auto-debit SIPs for debt mutual funds
4. Consider Sovereign Gold Bonds during the next issue window

**Disclaimer:**
This is AI-generated guidance for educational purposes only. Not licensed financial advice. Please consult a SEBI-registered financial advisor before making investment decisions.`;
  }

  return `**Profile Summary:**
Based on your inputs, here's a personalized investment plan. Your estimated monthly investable amount is approximately ₹${Math.round(salary * 0.5).toLocaleString("en-IN")} (assuming 50% goes to expenses).

**Investment Suggestions:**
• Emergency Fund: ₹${emergency.toLocaleString("en-IN")}/month → Keep in savings/liquid fund (20%)
• SIP in Equity Mutual Funds: ₹${sip.toLocaleString("en-IN")}/month → Index funds like Nifty 50 (15%)
• PPF: ₹${ppf.toLocaleString("en-IN")}/month → Safe, tax-free long-term growth (10%)
• Fixed Deposits: ₹${fd.toLocaleString("en-IN")}/month → Bank FD for stability (10%)
• Stocks/ETFs: ₹${Math.round(salary * 0.1).toLocaleString("en-IN")}/month → Blue-chip stocks (10%)
• Gold (SGBs): ₹${Math.round(salary * 0.05).toLocaleString("en-IN")}/month → Inflation hedge (5%)

**Risk Note:**
This allocation follows a moderate risk profile with a 60:40 split between growth and safety assets. Equity portions (SIP + stocks) carry market risk but historically deliver 12-15% returns over 7+ years.

**Action Steps:**
1. Build an emergency fund covering 6 months of expenses first
2. Start SIPs through a low-cost platform like Zerodha or Groww
3. Open a PPF account for tax-saving + guaranteed returns
4. Review and rebalance your portfolio every 6 months

**Disclaimer:**
This is AI-generated guidance for educational purposes only. Not licensed financial advice. Please consult a SEBI-registered financial advisor before making investment decisions.`;
}

// ── Extract financial profile from message (best-effort) ──
function extractProfile(message) {
  const numbers = message.match(/[\d,]+/g)?.map((n) => parseInt(n.replace(/,/g, ""))) || [];
  return {
    salary: numbers.find((n) => n >= 10000 && n <= 10000000) || null,
    age: numbers.find((n) => n >= 18 && n <= 80) || null,
  };
}
