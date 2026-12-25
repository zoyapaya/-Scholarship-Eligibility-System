from django.conf import settings
from django.db import models


class AuditLog(models.Model):
    class Action(models.TextChoices):
        USER_REGISTERED = "USER_REGISTERED", "User registered"
        USER_LOGIN = "USER_LOGIN", "User logged in"
        VERIFICATION_SUBMITTED = "VERIFICATION_SUBMITTED", "Verification submitted"
        VERIFICATION_APPROVED = "VERIFICATION_APPROVED", "Verification approved"
        VERIFICATION_REJECTED = "VERIFICATION_REJECTED", "Verification rejected"
        SCHOLARSHIP_CREATED = "SCHOLARSHIP_CREATED", "Scholarship created"
        SCHOLARSHIP_UPDATED = "SCHOLARSHIP_UPDATED", "Scholarship updated"
        SCHOLARSHIP_PUBLISHED = "SCHOLARSHIP_PUBLISHED", "Scholarship published"
        SCHOLARSHIP_CLOSED = "SCHOLARSHIP_CLOSED", "Scholarship closed"
        APPLICATION_SUBMITTED = "APPLICATION_SUBMITTED", "Application submitted"
        APPLICATION_REEVALUATED = "APPLICATION_REEVALUATED", "Application reevaluated"
        APPLICATION_SCORED = "APPLICATION_SCORED", "Application scored by committee"
        APPLICATION_STATUS_CHANGED = "APPLICATION_STATUS_CHANGED", "Application status changed"

    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="audit_logs",
    )
    action = models.CharField(max_length=50, choices=Action.choices)
    target_type = models.CharField(max_length=50, blank=True)
    target_id = models.CharField(max_length=50, blank=True)
    description = models.TextField(blank=True)
    metadata = models.JSONField(default=dict, blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)
        indexes = [
            models.Index(fields=["action", "-created_at"]),
            models.Index(fields=["target_type", "target_id"]),
        ]

    def __str__(self):
        who = self.actor.username if self.actor else "system"
        return f"[{self.created_at:%Y-%m-%d %H:%M}] {who} → {self.action}"