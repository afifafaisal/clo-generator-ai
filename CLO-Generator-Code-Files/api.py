# pyrefly: ignore [missing-import]
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import io
import docx
from PyPDF2 import PdfReader
from ai_engine import generate_clos_from_text

app = FastAPI(title="CLO & SkillGen API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerateRequest(BaseModel):
    text: str

def extract_text_from_file(file: UploadFile, content: bytes) -> str:
    text = ""
    filename = file.filename.lower()
    if filename.endswith(".pdf"):
        reader = PdfReader(io.BytesIO(content))
        for page in reader.pages:
            text += page.extract_text() or ""
    elif filename.endswith(".docx"):
        doc = docx.Document(io.BytesIO(content))
        for para in doc.paragraphs:
            text += para.text + "\n"
    elif filename.endswith(".txt"):
        text = content.decode("utf-8")
    return text

@app.post("/api/generate")
async def generate_clos(
    text: str = Form(""),
    file: UploadFile = File(None)
):
    final_text = text
    if file:
        content = await file.read()
        extracted = extract_text_from_file(file, content)
        final_text += "\n" + extracted

    if not final_text.strip():
        raise HTTPException(status_code=400, detail="No content provided")

    # Call the AI engine
    try:
        result = generate_clos_from_text(final_text)
        return {"result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
