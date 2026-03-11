/**
 * TypingIndicator – Animated bouncing dots shown while AI is "thinking"
 */
export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-5 py-3 glass-card w-fit">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full"
          style={{
            background: "#7c5cfc",
            animation: `typingBounce 0.9s ease infinite`,
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}
