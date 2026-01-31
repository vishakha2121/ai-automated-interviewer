
import os
from dotenv import load_dotenv
from pathlib import Path

# 🔥 Explicitly load backend/.env
BASE_DIR = Path(__file__).resolve().parent.parent.parent
ENV_PATH = BASE_DIR / ".env"

load_dotenv(dotenv_path=ENV_PATH)

GEMINI_API_KEY = os.getenv("IzaSyCxi12ZOV_2S0a_eNknbhaNYyTOoL1CsVA")
