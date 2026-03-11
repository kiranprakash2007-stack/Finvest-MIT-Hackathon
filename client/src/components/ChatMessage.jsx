/**
 * ChatMessage – Glass-dark message bubble with structured response cards
 * Supports both user messages and AI structured responses
 */
import { motion } from "framer-motion";

/**
 * Tries to parse AI response into structured sections.
 * Looks for sections like "Profile Summary:", "Investment Suggestions:", etc.
 */
function parseStructuredResponse(text) {
  const sections = [];
  const sectionHeaders = [
    { key: "summary", labels: ["profile summary", "financial summary", "summary"] },
    { key: "allocation", labels: ["investment suggestion", "suggested investment", "investment allocation", "recommended investment", "allocation"] },
    { key: "risk", labels: ["risk note", "risk level", "risk assessment", "risk"] },
    { key: "action", labels: ["action plan", "action steps", "next steps", "action"] },
    { key: "disclaimer", labels: ["disclaimer", "note", "important"] },
  ];

  // Check if response has recognizable structure
  const lines = text.split("\n");
  let currentSection = null;
  let currentContent = [];
  let hasStructure = false;

  for (const line of lines) {
    const trimmed = line.trim();
    const lower = trimmed.toLowerCase().replace(/[*#:_]/g, "").trim();

    let matched = false;
    for (const { key, labels } of sectionHeaders) {
      if (labels.some((l) => lower === l || lower.startsWith(l))) {
        if (currentSection) {
          sections.push({ key: currentSection, content: currentContent.join("\n").trim() });
        }
        currentSection = key;
        currentContent = [];
        hasStructure = true;
        matched = true;
        break;
      }
    }

    if (!matched) {
      currentContent.push(trimmed);
    }
  }

  if (currentSection) {
    sections.push({ key: currentSection, content: currentContent.join("\n").trim() });
  }

  return hasStructure ? sections : null;
}

const sectionMeta = {
  summary: { icon: "📊", title: "Profile Summary", color: "#00b4d8" },
  allocation: { icon: "💰", title: "Investment Suggestions", color: "#00d4aa" },
  risk: { icon: "⚠️", title: "Risk Assessment", color: "#f59e0b" },
  action: { icon: "🎯", title: "Action Steps", color: "#7c5cfc" },
  disclaimer: { icon: "📋", title: "Disclaimer", color: "#64748b" },
};

function StructuredCard({ section }) {
  const meta = sectionMeta[section.key] || { icon: "📌", title: section.key, color: "#7c5cfc" };
  return (
    <div
      className="rounded-xl p-4 mt-2"
      style={{
        background: "rgba(15,20,32,0.7)",
        border: `1px solid ${meta.color}22`,
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-base">{meta.icon}</span>
        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: meta.color }}>
          {meta.title}
        </span>
      </div>
      <p className="text-sm text-[#cbd5e1] leading-relaxed whitespace-pre-wrap">{section.content}</p>
    </div>
  );
}

export default function ChatMessage({ role, content, timestamp }) {
  const isUser = role === "user";
  const structured = !isUser ? parseStructuredResponse(content) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`flex gap-3 max-w-3xl ${isUser ? "flex-row-reverse self-end" : ""}`}
    >
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-sm font-bold"
        style={{
          background: isUser
            ? "linear-gradient(135deg, #f59e0b, #f97316)"
            : "linear-gradient(135deg, #7c5cfc, #00d4aa)",
        }}
      >
        {isUser ? "👤" : "🤖"}
      </div>

      {/* Message */}
      <div className={isUser ? "text-right" : ""}>
        <div
          className="px-4 py-3 rounded-2xl text-sm leading-relaxed"
          style={{
            background: isUser ? "rgba(124,92,252,0.15)" : "rgba(15,20,32,0.6)",
            border: isUser ? "1px solid rgba(124,92,252,0.25)" : "1px solid rgba(255,255,255,0.06)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
          {structured ? (
            <div className="space-y-1">
              {structured.map((s, i) => (
                <StructuredCard key={i} section={s} />
              ))}
            </div>
          ) : (
            <p className="whitespace-pre-wrap">{content}</p>
          )}
        </div>
        {timestamp && (
          <p className="text-[11px] text-[#475569] mt-1">{timestamp}</p>
        )}
      </div>
    </motion.div>
  );
}
