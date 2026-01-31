from app.services.gemini_service import call_gemini
from app.constants.prompts import EVALUATION_PROMPT

def evaluate_answer(answer: str):
    prompt = EVALUATION_PROMPT + "\n" + answer
    return call_gemini(prompt)
