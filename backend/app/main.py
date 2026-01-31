from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import (
    interview,
    upload,
    transcription,
    ocr,
    question,
    evaluation
)

app = FastAPI(title="AI Automated Interviewer")

# ✅ CORS (REQUIRED FOR FRONTEND ↔ BACKEND)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(interview.router, prefix="/interview", tags=["Interview"])
app.include_router(upload.router, prefix="/upload", tags=["Upload"])
app.include_router(transcription.router, prefix="/stt", tags=["STT"])
app.include_router(ocr.router, prefix="/ocr", tags=["OCR"])
app.include_router(question.router, prefix="/question", tags=["Question"])
app.include_router(evaluation.router, prefix="/evaluation", tags=["Evaluation"])

@app.get("/")
def root():
    return {"status": "Backend is running"}
