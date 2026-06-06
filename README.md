# AI-Powered Data Analytics Dashboard

A scalable, full-stack architecture for AI-assisted data analysis, visualization, and forecasting.

## Project Structure

```
AIAnalyticsDashboard/
├── client/          # React + Vite Frontend (JavaScript ESM + Tailwind v4)
├── server/          # Node.js + Express Backend (JavaScript ESM + MongoDB)
├── ai-service/      # FastAPI Python Backend (Python + Pandas/SciKit)
├── docs/            # Architecture and documentation files
└── README.md        # Global setup guide
```

## Quick Start Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas instance)
- [Python](https://www.python.org/) (v3.9+)

---

### 1. Frontend Setup (`client`)
1. Navigate to client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```

---

### 2. Backend Setup (`server`)
1. Navigate to server folder:
   ```bash
   cd server
   ```
2. Setup environment variables:
   ```bash
   cp .env.example .env
   ```
   *Edit `.env` and fill in your `MONGODB_URI` and port config.*
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run dev server:
   ```bash
   npm run dev
   ```

---

### 3. AI Service Setup (`ai-service`)
1. Navigate to ai-service folder:
   ```bash
   cd ai-service
   ```
2. Create and activate a Python virtual environment:
   ```bash
   # On Windows
   python -m venv venv
   .\venv\Scripts\activate

   # On macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install requirements:
   ```bash
   pip install -r requirements.txt
   ```
4. Setup environment variables:
   ```bash
   cp .env.example .env
   ```
5. Run development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
