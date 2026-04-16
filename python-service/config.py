import os
from dotenv import load_dotenv

load_dotenv()

PORT = int(os.getenv("PYTHON_PORT", "8000"))
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
CONTACT_EMAIL = os.getenv("CONTACT_EMAIL", "hello@nutriballs.in")
