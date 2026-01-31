from app.services.gemini_service import call_gemini
from app.constants.prompts import PROJECT_ANALYSIS_PROMPT

def summarize(text: str):
    return call_gemini(PROJECT_ANALYSIS_PROMPT + "\n" + text)
