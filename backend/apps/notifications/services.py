from .models import Notification


def notify(
    recipient,
    *,
    title,
    message,
    type=Notification.Type.SYSTEM,
    target=None,
):
    if recipient is None:
        return None
    related_object_type = target.__class__.__name__ if target else ""
    related_object_id = str(getattr(target, "pk", "")) if target else ""
    return Notification.objects.create(
        recipient=recipient,
        title=title,
        message=message,
        type=type,
        related_object_type=related_object_type,
        related_object_id=related_object_id,
    )


def notify_verification(recipient, approved: bool, reason=""):
    if approved:
        return notify(
            recipient,
            type=Notification.Type.VERIFICATION_APPROVED,
            title="University enrollment verified",
            message="Your university enrollment has been verified. You can now apply for scholarships.",
        )
    return notify(
        recipient,
        type=Notification.Type.VERIFICATION_REJECTED,
        title="Verification rejected",
        message=f"Your verification was rejected. {reason}".strip(),
    )


def notify_application_status(recipient, application, new_status):
    return notify(
        recipient,
        type=Notification.Type.APPLICATION_STATUS_CHANGED,
        title=f"Application for {application.scholarship.title}: {new_status}",
        message=f"Your application status is now {new_status}.",
        target=application,
    )