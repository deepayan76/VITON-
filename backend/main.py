from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import random
import os

app = FastAPI(title="VITON - Virtual Try-On API")

# CORS - allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve sample output images as static files
SAMPLE_DIR = os.path.join(os.path.dirname(__file__), "sample_outputs")
app.mount("/sample_outputs", StaticFiles(directory=SAMPLE_DIR), name="sample_outputs")


@app.post("/tryon")
async def try_on(
    person: UploadFile = File(...),
    cloth: UploadFile = File(...)
):
    """
    Accept person photo and clothing image uploads.
    Ignore actual processing — return a random sample result image.
    """
    # Validate that files were actually uploaded
    if not person.filename or not cloth.filename:
        raise HTTPException(status_code=400, detail="Both person photo and clothing image are required.")

    # Read files to consume them (simulate upload acceptance)
    await person.read()
    await cloth.read()

    # Pick a random sample output image
    try:
        sample_files = [
            f for f in os.listdir(SAMPLE_DIR)
            if f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp'))
        ]
        if not sample_files:
            raise HTTPException(status_code=500, detail="No sample images available.")
        
        chosen = random.choice(sample_files)
        result_url = f"/sample_outputs/{chosen}"
        
        return {
            "success": True,
            "result_url": result_url,
            "message": "Try-on complete!"
        }
    except FileNotFoundError:
        raise HTTPException(status_code=500, detail="Sample outputs directory not found.")


@app.get("/health")
async def health_check():
    return {"status": "ok"}
