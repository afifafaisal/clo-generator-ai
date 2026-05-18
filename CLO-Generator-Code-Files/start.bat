@echo off
echo Starting CLO & SkillGen AI System...

echo Starting FastAPI Backend...
start cmd /k "call env\Scripts\activate.bat && python api.py"

echo Starting Next.js Frontend...
start cmd /k "cd frontend && npm run dev"

echo Both systems are starting. The frontend will be available at http://localhost:3000
