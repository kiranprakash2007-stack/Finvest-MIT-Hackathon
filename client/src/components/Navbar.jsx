/**
 * Navbar – Sticky translucent navigation with AI-fintech branding
 */
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4"
      style={{
        background: "rgba(6, 8, 18, 0.7)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Logo */}
      <a href="#home" className="flex items-center gap-2 no-underline">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg font-bold"
          style={{ background: "linear-gradient(135deg, #7c5cfc, #00d4aa)" }}>
          ₹
        </div>
        <span className="text-lg font-extrabold tracking-tight text-white">
          Fin<span className="gradient-text">Vest</span> AI
        </span>
      </a>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-8">
        <a href="#home" className="text-sm font-medium text-[#64748b] hover:text-white transition-colors no-underline">
          Home
        </a>
        <a href="#chatbot" className="text-sm font-medium text-[#64748b] hover:text-white transition-colors no-underline">
          Chatbot
        </a>
        <a
          href="#chatbot"
          className="btn-gradient px-5 py-2 text-sm"
        >
          Try AI ✦
        </a>
      </div>

      {/* Mobile CTA */}
      <a href="#chatbot" className="md:hidden btn-gradient px-4 py-2 text-xs">
        Try AI
      </a>
    </motion.nav>
  );
}
