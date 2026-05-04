# 🧠 What If Engine — AI Cause & Effect Simulator

> Explore alternate realities powered by Groq AI. Enter any scenario and watch a detailed cause-and-effect timeline unfold.

## ✨ Features

- 🔮 **AI-powered simulations** via Groq LLaMA-3.3-70B
- 📅 **Interactive timeline** with animated, color-coded events
- 🌌 **Visual simulation canvas** with particles & orbital rings
- 🗂 **Multi-scenario stacking** — run multiple "what ifs" simultaneously
- ⚡ **Fast & responsive** — built on Vite + React
- 🎨 **Futuristic neon UI** — dark mode with glassmorphism effects

## 🧱 Tech Stack

| Layer     | Technology               |
|-----------|--------------------------|
| Frontend  | React 18, Vite, Tailwind CSS v3, Framer Motion |
| Backend   | Node.js, Express         |
| AI        | Groq API (LLaMA-3.3-70B) |

## 📁 Project Structure

```
what-if-engine/
├── client/            # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── InputBox.jsx
│   │   │   ├── Timeline.jsx
│   │   │   ├── SimulationCanvas.jsx
│   │   │   └── ScenarioList.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── server/            # Express backend
    ├── server.js
    ├── groq.js
    └── package.json
```

## 🛠 Setup Instructions

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment

```bash
# In the server/ directory:
cp .env.example .env

# Edit .env and add your Groq API key:
# GROQ_API_KEY=your_groq_api_key_here
```

> Get a free Groq API key at [console.groq.com](https://console.groq.com)

### 3. Run the App

Open **two terminals**:

**Terminal 1 — Start the backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:3001
```

**Terminal 2 — Start the frontend:**
```bash
cd client
npm run dev
# App opens at http://localhost:5173
```

### 4. Use It!

Open `http://localhost:5173` and try: *"What if electricity didn't exist?"*

## 🔑 Environment Variables

| Variable       | Description                        |
|----------------|------------------------------------|
| `GROQ_API_KEY` | Your Groq API key (required)       |
| `PORT`         | Backend port (default: `3001`)     |

## 📄 License

MIT — free to use and modify.
