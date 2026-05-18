# 🎓 CLO & SkillGen AI

An AI-powered web application that generates **Course Learning Outcomes (CLOs)** and **Skills** from uploaded academic content using Bloom's Taxonomy alignment.

Upload a syllabus, lecture notes, or course description — and the AI engine will automatically extract structured, accreditation-ready CLOs and relevant skills.

---

## 🖼️ Features

- **Smart Document Processing** — Upload PDF, DOCX, or TXT files
- **AI-Powered CLO Generation** — Structured outcomes aligned with Bloom's Taxonomy
- **Skill Extraction** — Automatically identifies technical and soft skills
- **Modern Dashboard** — Premium SaaS-style interface with animations
- **Export Support** — Download generated CLOs as text files
- **Generation History** — Track all your previous generations

---

## 🛠️ Tech Stack

| Layer      | Technology                                      |
| ---------- | ----------------------------------------------- |
| Frontend   | Next.js, React, TypeScript, Tailwind CSS, Framer Motion |
| Backend    | Python, FastAPI, Uvicorn                        |
| AI Engine  | Groq API (LLaMA 3.1 8B)                        |
| State Mgmt | Zustand                                        |

---

## 📁 Project Structure

```
CLO-Generator-Code-Files/
├── ai_engine.py          # Core AI logic (Groq LLaMA prompt)
├── api.py                # FastAPI backend server
├── app.py                # Original Streamlit prototype
├── requirements.txt      # Python dependencies
├── .env                  # API keys (Groq, Pinecone)
├── start.bat             # One-click launcher (Windows)
├── env/                  # Python virtual environment
└── frontend/             # Next.js web application
    └── src/
        ├── app/
        │   ├── page.tsx              # Landing page
        │   └── dashboard/
        │       ├── layout.tsx        # Dashboard sidebar & topbar
        │       ├── page.tsx          # Dashboard overview
        │       ├── upload/page.tsx   # Upload & process content
        │       ├── clo/page.tsx      # View generated CLOs
        │       ├── skills/page.tsx   # View extracted skills
        │       └── history/page.tsx  # Generation history
        ├── components/ui/            # Reusable UI components
        ├── store/                    # Zustand state management
        └── lib/                      # Utility functions
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.10+** installed
- **Node.js 18+** and **npm** installed
- A **Groq API key** ([get one free here](https://console.groq.com/keys))

---

### Step 1: Clone / Download the Project

```bash
cd CLO-Generator-Code-Files
```

### Step 2: Set Up Python Backend

#### Create and activate a virtual environment:

```bash
python -m venv env
```

**Windows:**
```powershell
.\env\Scripts\activate
```

**macOS/Linux:**
```bash
source env/bin/activate
```

#### Install Python dependencies:

```bash
pip install -r requirements.txt
pip install fastapi uvicorn python-multipart PyPDF2 python-docx
```

### Step 3: Configure API Keys

Create a `.env` file in the root folder (or edit the existing one):

```env
GROQ_API_KEY=your_groq_api_key_here
```

> ⚠️ Also update the API key inside `ai_engine.py` on line 4 if needed.

### Step 4: Set Up Frontend

```bash
cd frontend
npm install
cd ..
```

### Step 5: Run the Application

#### Option A — One-click (Windows only)

Double-click **`start.bat`** — it launches both servers automatically.

#### Option B — Two terminals manually

**Terminal 1 — Backend:**
```powershell
.\env\Scripts\activate
python api.py
```
You should see: `Uvicorn running on http://0.0.0.0:8000`

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```
You should see: `Ready in ...ms`

### Step 6: Open the App

Open your browser and go to:

> ### 🌐 **http://localhost:3000**

---

## 📖 How to Use

1. Open **http://localhost:3000** in your browser
2. Click **"Get Started"** or navigate to **Upload & Process**
3. Either **paste course content** into the text box or **drag & drop a file** (PDF / DOCX / TXT)
4. Click **"Generate AI Outcomes"**
5. Wait for the AI to process (you'll see animated progress steps)
6. View your generated **CLOs** on the CLO page and **Skills** on the Skills page
7. **Export** results as a text file using the download button

---

## 🔌 API Endpoints

| Method | Endpoint         | Description                          |
| ------ | ---------------- | ------------------------------------ |
| POST   | `/api/generate`  | Generate CLOs & Skills from content  |

**Request:** `multipart/form-data` with fields:
- `text` (string) — Pasted course content
- `file` (file, optional) — Uploaded document

**Response:**
```json
{
  "result": "CLOs:\n1. [Understand] - ...\n\nSkills:\n- ..."
}
```

---

## 🔧 Troubleshooting

| Problem | Solution |
| ------- | -------- |
| `localhost refused to connect` | Make sure both servers are running (backend on 8000, frontend on 3000) |
| `Cannot find module fastapi` | Run `pip install fastapi uvicorn python-multipart` inside your virtual environment |
| Frontend build errors | Run `cd frontend && npm install` to ensure all dependencies are installed |
| AI generation fails | Check that your Groq API key is valid in `ai_engine.py` |
| Port already in use | Kill existing processes: `taskkill /F /IM python.exe` or change the port |

---

## 👥 Authors

- Built as part of **22MSDWE215 Deep Learning CEP** by **Afifa Faisal(22MDSWE215)**

---

## 📄 License

This project is for educational purposes.
