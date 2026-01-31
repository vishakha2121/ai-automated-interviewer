import requests
from app.core.config import GEMINI_API_KEY

URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent"

def call_gemini(prompt: str):
    if GEMINI_API_KEY is None or GEMINI_API_KEY.strip() == "":
        return {
            "error": "GEMINI_API_KEY not loaded",
            "hint": "Check backend/.env and config.py"
        }

    payload = {
        "contents": [
            {
                "parts": [
                    {"text": prompt}
                ]
            }
        ]
    }

    response = requests.post(
        URL,
        params={"key": GEMINI_API_KEY},
        json=payload,
        timeout=30
    )

    return response.json()
