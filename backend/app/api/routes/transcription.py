from fastapi import APIRouter
from app.services.stt_service import speech_to_text

router = APIRouter()

@router.post("/")
def transcribe(audio_path: str):
    text = speech_to_text(audio_path)
    return {"transcript": text}
