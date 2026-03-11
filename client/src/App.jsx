/**
 * App.jsx – Main application layout
 * Single-page with smooth scroll: Navbar → Hero → Chatbot → Footer
 */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./sections/HeroSection";
import ChatbotSection from "./sections/ChatbotSection";

export default function App() {
  return (
    <div className="min-h-screen relative" style={{ background: "#060812" }}>
      <Navbar />
      <HeroSection />
      <ChatbotSection />
      <Footer />
    </div>
  );
}
