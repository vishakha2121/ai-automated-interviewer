from pydantic import BaseModel

class EvaluationResponse(BaseModel):
    score: int
    feedback: str
