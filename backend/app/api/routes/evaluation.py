from fastapi import APIRouter
from pydantic import BaseModel
from app.services.evaluation_service import evaluate_answer

router = APIRouter()

class EvaluationRequest(BaseModel):
    answer: str

@router.post("/")
def evaluate(req: EvaluationRequest):
    return evaluate_answer(req.answer)
