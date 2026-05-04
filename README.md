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

### 1. Install Everything

From the root directory:
```bash
npm run install-all
```

### 2. Configure Environment

In the `server/` directory, create a `.env` file:
```bash
GROQ_API_KEY=your_groq_api_key_here
```

### 3. Run Locally

To run both client and server in development mode:
```bash
npm run dev
```

## 🚀 Deployment

The project is structured for easy deployment on platforms like **Render**, **Railway**, or **Vercel**.

### GitHub Deployment Steps:
1. Create a new repository on GitHub.
2. Push the code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### Recommended Hosting: Render
1. Connect your GitHub repository to [Render](https://render.com).
2. Create a **Web Service**.
3. Use the following settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install && cd client && npm install && npm run build && cd ../server && npm install`
   - **Start Command**: `npm start`
4. Add your `GROQ_API_KEY` to the **Environment Variables** in Render.

## 📄 License

MIT — free to use and modify.
