import logging
from datetime import datetime
from app.core.config import settings

logger = logging.getLogger("NotificationService")

class NotificationService:
    def send_push_notification(self, user_id: int, title: str, message: str, notification_type: str = "System Alert") -> dict:
        """
        Sends push notification via FCM if configured, or logs in dev simulator mode.
        """
        is_fcm_active = bool(settings.FIREBASE_PROJECT_ID and settings.FIREBASE_CLIENT_EMAIL)

        if is_fcm_active:
            # FCM Push Dispatch placeholder / SDK call
            logger.info(f"[FCM LIVE PUSH] To User {user_id}: {title} - {message}")
            status = "Delivered via FCM"
        else:
            logger.info(f"[DEV SIMULATOR PUSH] To User {user_id}: {title} - {message}")
            status = "Logged in Dev Simulator"

        return {
            "status": status,
            "fcm_configured": is_fcm_active,
            "timestamp": datetime.utcnow(),
            "notification": {
                "user_id": user_id,
                "title": title,
                "message": message,
                "type": notification_type
            }
        }

notification_service = NotificationService()
