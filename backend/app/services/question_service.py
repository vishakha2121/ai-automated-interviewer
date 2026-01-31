from app.services.gemini_service import call_gemini
from app.constants.prompts import QUESTION_PROMPT

def generate_question(context: str):
    prompt = QUESTION_PROMPT + "\n" + context
    return call_gemini(prompt)
