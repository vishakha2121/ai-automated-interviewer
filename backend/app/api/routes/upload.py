from fastapi import APIRouter, UploadFile, File
import os, shutil

router = APIRouter()

@router.post("/audio")
def upload_audio(file: UploadFile = File(...)):
    path = f"uploads/audio/{file.filename}"
    os.makedirs("uploads/audio", exist_ok=True)
    with open(path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    return {"path": path}
