from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        STUDENT = "STUDENT", "Student"
        OFFICER = "OFFICER", "Verification Officer"
        COMMITTEE = "COMMITTEE", "Committee Member"
        ADMIN = "ADMIN", "Administrator"

    class Language(models.TextChoices):
        ENGLISH = "en", "English"
        DARI = "fa", "Dari"
        PASHTO = "ps", "Pashto"

    email = models.EmailField(unique=True)
    university_id = models.CharField(max_length=30, unique=True, null=True, blank=True)
    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.STUDENT,
    )
    is_university_verified = models.BooleanField(default=False)
    preferred_language = models.CharField(
        max_length=2,
        choices=Language.choices,
        default=Language.DARI,
    )

    def __str__(self):
        return f"{self.username} ({self.role})"