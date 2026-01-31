from fastapi import APIRouter
from app.sessions.active_sessions import sessions

router = APIRouter()

@router.post("/start")
def start_interview(session_id: str):
    sessions[session_id] = {
        "transcript": "",
        "ocr_text": "",
        "questions": [],
        "answers": []
    }
    return {"message": "Interview session started", "session_id": session_id}
