from fastapi import APIRouter
from app.services.ocr_service import extract_text_from_image

router = APIRouter()

@router.post("/")
def ocr(image_path: str):
    text = extract_text_from_image(image_path)
    return {"ocr_text": text}
