from django.db import models

# Create your models here.
from django.conf import settings
from django.db import models


class Notification(models.Model):
    class Type(models.TextChoices):
        VERIFICATION_APPROVED = "VERIFICATION_APPROVED", "Verification approved"
        VERIFICATION_REJECTED = "VERIFICATION_REJECTED", "Verification rejected"
        APPLICATION_STATUS_CHANGED = "APPLICATION_STATUS_CHANGED", "Application status changed"
        SYSTEM = "SYSTEM", "System"

    recipient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="notifications",
    )
    type = models.CharField(max_length=50, choices=Type.choices, default=Type.SYSTEM)
    title = models.CharField(max_length=200)
    message = models.TextField()
    related_object_type = models.CharField(max_length=50, blank=True)
    related_object_id = models.CharField(max_length=50, blank=True)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)
        indexes = [models.Index(fields=["recipient", "is_read", "-created_at"])]

    def __str__(self):
        return f"{self.recipient.username} - {self.title}"