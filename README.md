# FinVest AI 💹

**AI-Powered Investment Guidance Based on Your Salary**

A dark-themed, 3D financial AI advisory website built for hackathon. Features Spline AI robot, Three.js particles, and Chrome's built-in Gemini Nano for on-device AI inference.

![Stack](https://img.shields.io/badge/React-Vite-blue) ![Stack](https://img.shields.io/badge/Three.js-R3F-purple) ![Stack](https://img.shields.io/badge/Express-MongoDB-green) ![Stack](https://img.shields.io/badge/Gemini_Nano-Chrome_AI-orange)

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React, Vite, Tailwind CSS v4, Three.js, React Three Fiber, Framer Motion, Spline AI |
| Backend | Node.js, Express.js, Mongoose |
| Database | MongoDB |
| AI | Chrome Built-in AI (Gemini Nano) — runs entirely on-device |

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally (or Atlas URI)
- Chrome 127+ with built-in AI enabled (optional — demo fallback provided)

### 1. Clone & Setup

```bash
cd d:\Hackathon
```

### 2. Start Backend

```bash
cd server
copy .env.example .env      # Edit with your MongoDB URI
npm install
npm run dev
```

Server runs at `http://localhost:5000`

### 3. Start Frontend

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:3000`

### 4. Enable Chrome Built-in AI (Optional)

To use real Gemini Nano on-device:
1. Open `chrome://flags/#optimization-guide-on-device-model`
2. Set to **Enabled BypassPerfRequirement**
3. Open `chrome://flags/#prompt-api-for-gemini-nano`
4. Set to **Enabled**
5. Restart Chrome
6. Open `chrome://components` → check "Optimization Guide On Device Model" is downloaded

> Without Chrome AI enabled, the chatbot uses a smart fallback that generates realistic structured responses.

## Project Structure

```
d:\Hackathon\
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/     # Navbar, Footer, ParticleBackground, ChatMessage, TypingIndicator
│       ├── sections/       # HeroSection, ChatbotSection
│       ├── App.jsx
│       └── index.css       # Tailwind + design system
├── server/                 # Express backend
│   ├── config/             # MongoDB connection
│   ├── controllers/        # Chat controller
│   ├── models/             # User, ChatHistory schemas
│   ├── routes/             # API routes
│   └── index.js            # Entry point
└── README.md
```

## Features

- 🤖 **On-device AI** — Gemini Nano processes queries locally, no API key needed
- 🌐 **3D Hero** — Spline AI robot with Three.js particle background
- 💬 **Smart Chat** — Structured investment advice with cards
- 🎨 **Premium UI** — Dark glassmorphism, neon accents, smooth animations
- 📱 **Responsive** — Works on all screen sizes
- 💾 **Persistent** — Chat history saved to MongoDB

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/chat` | Save chat message pair |
| GET | `/api/chat/:sessionId` | Get session history |

## License

MIT — Built with 💜 for Hackathon 2026
