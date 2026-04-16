import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import ALLOWED_ORIGINS
from models import ContactMessage, ContactResponse
from services.email_service import send_notification

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="NutriBalls Python Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/contact", response_model=ContactResponse)
async def contact(msg: ContactMessage):
    logger.info(f"Contact form received from {msg.name} ({msg.email})")
    await send_notification(msg.name, msg.email, msg.message)
    return ContactResponse(
        success=True,
        message="Thank you for reaching out! We'll get back to you soon.",
    )
