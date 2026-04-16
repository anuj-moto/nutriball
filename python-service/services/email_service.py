import logging

logger = logging.getLogger(__name__)


async def send_notification(name: str, email: str, message: str) -> bool:
    """
    Placeholder for email notification.
    In production, integrate with SMTP, Resend, or SendGrid.
    """
    logger.info(
        "New contact form submission:\n"
        f"  Name: {name}\n"
        f"  Email: {email}\n"
        f"  Message: {message}"
    )
    return True
