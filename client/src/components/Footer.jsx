/**
 * Footer – Minimal, elegant footer with project info
 */
export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t py-8 px-6 md:px-10"
      style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(6,8,18,0.8)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="text-center md:text-left">
          <h3 className="text-base font-bold">
            Fin<span className="gradient-text">Vest</span> AI
          </h3>
          <p className="text-xs text-[#64748b] mt-1">
            AI-powered investment guidance based on your financial profile.
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a href="#home" className="text-xs text-[#64748b] hover:text-white transition-colors no-underline">
            Home
          </a>
          <a href="#chatbot" className="text-xs text-[#64748b] hover:text-white transition-colors no-underline">
            Chatbot
          </a>
        </div>

        {/* Meta */}
        <div className="text-center md:text-right">
          <span className="inline-block text-[10px] px-3 py-1 rounded-full font-semibold mb-1"
            style={{
              background: "rgba(124,92,252,0.12)",
              border: "1px solid rgba(124,92,252,0.25)",
              color: "#7c5cfc",
            }}>
            HACKATHON 2026
          </span>
          <p className="text-[11px] text-[#64748b]">
            © {new Date().getFullYear()} FinVest AI. Built with 💜
          </p>
        </div>
      </div>
    </footer>
  );
}
