/**
 * HeroSection – Full-screen premium hero with 3D robot,
 * Three.js particle background, and Framer Motion animations
 */
import { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import ParticleBackground from "../components/ParticleBackground";
import Robot3D from "../components/Robot3D";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: "easeOut" },
  }),
};

const features = [
  { icon: "🎯", title: "Personalized Suggestions", desc: "Tailored to your income & goals" },
  { icon: "💰", title: "Salary-Based Planning", desc: "Smart allocation from your paycheck" },
  { icon: "🛡️", title: "Risk-Aware Insights", desc: "Balanced strategies for your comfort" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-10"
    >
      {/* Three.js particles background */}
      <ParticleBackground />

      {/* Ambient glow blobs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600, height: 600,
          background: "radial-gradient(circle, rgba(124,92,252,0.12) 0%, transparent 70%)",
          top: "-10%", right: "-10%",
          animation: "glowPulse 4s infinite",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500, height: 500,
          background: "radial-gradient(circle, rgba(0,212,170,0.08) 0%, transparent 70%)",
          bottom: "5%", left: "-8%",
          animation: "glowPulse 5s infinite",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
        {/* Left – Text content */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{
              background: "rgba(124,92,252,0.1)",
              border: "1px solid rgba(124,92,252,0.25)",
              color: "#7c5cfc",
            }}
          >
            ✦ Powered by Gemini Nano AI
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight"
          >
            AI-Powered{" "}
            <span className="gradient-text">Investment Guidance</span>{" "}
            Based on Your Salary
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-5 text-base sm:text-lg text-[#94a3b8] leading-relaxed max-w-xl"
          >
            Get smart, personalized investment suggestions based on your income,
            goals, and financial profile — powered by on-device AI for complete privacy.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a href="#chatbot" className="btn-gradient px-7 py-3 text-sm">
              Start Chat →
            </a>
            <a href="#chatbot" className="btn-outline px-7 py-3 text-sm">
              Explore AI Advisor
            </a>
          </motion.div>
        </div>

        {/* Right – 3D Robot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative h-[350px] sm:h-[450px] lg:h-[520px]"
        >
          <Robot3D />

          {/* Glow behind robot */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(circle at center, rgba(124,92,252,0.15) 0%, transparent 60%)",
              filter: "blur(40px)",
              zIndex: -1,
            }}
          />
        </motion.div>
      </div>

      {/* Feature highlights row */}
      <div className="absolute bottom-6 left-0 right-0 z-10 px-6 md:px-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4 + i}
              className="glass-card px-5 py-4 flex items-center gap-4 hover:border-[rgba(124,92,252,0.3)] transition-colors cursor-default"
            >
              <span className="text-2xl">{f.icon}</span>
              <div>
                <p className="text-sm font-bold">{f.title}</p>
                <p className="text-xs text-[#64748b]">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
