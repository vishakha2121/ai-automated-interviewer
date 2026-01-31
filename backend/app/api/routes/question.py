from fastapi import APIRouter
from pydantic import BaseModel
from app.services.question_service import generate_question

router = APIRouter()

class QuestionRequest(BaseModel):
    context: str

@router.post("/")
def ask(req: QuestionRequest):
    return generate_question(req.context)
