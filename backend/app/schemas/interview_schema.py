from pydantic import BaseModel

class InterviewRequest(BaseModel):
    session_id: str
