from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models


class Application(models.Model):
    class Status(models.TextChoices):
        SUBMITTED = "SUBMITTED", "Submitted"
        UNDER_REVIEW = "UNDER_REVIEW", "Under Review"
        APPROVED = "APPROVED", "Approved"
        REJECTED = "REJECTED", "Rejected"

    class EligibilityStatus(models.TextChoices):
        PENDING = "PENDING", "Pending"
        ELIGIBLE = "ELIGIBLE", "Eligible"
        NOT_ELIGIBLE = "NOT_ELIGIBLE", "Not Eligible"

    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="scholarship_applications",
    )

    scholarship = models.ForeignKey(
        "scholarships.Scholarship",
        on_delete=models.PROTECT,
        related_name="applications",
    )

    applicant_data = models.JSONField(default=dict)

    eligibility_status = models.CharField(
        max_length=20,
        choices=EligibilityStatus.choices,
        default=EligibilityStatus.PENDING,
    )

    eligibility_results = models.JSONField(default=dict, blank=True)

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.SUBMITTED,
    )

    # ─── Committee scoring ───
    committee_score = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
        help_text="1–10 score assigned by a committee member.",
    )
    committee_notes = models.TextField(blank=True)
    reviewed_by_committee = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="committee_reviews",
    )
    scored_at = models.DateTimeField(null=True, blank=True)

    submitted_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-submitted_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["student", "scholarship"],
                name="unique_student_scholarship_application",
            )
        ]

    def clean(self):
        if self.student and self.student.role != "STUDENT":
            raise ValidationError(
                "Only students can submit scholarship applications."
            )
        if self.committee_score is not None and not (
            0 < self.committee_score <= 10
        ):
            raise ValidationError("Committee score must be between 1 and 10.")

    def __str__(self):
        return f"{self.student.username} - {self.scholarship.title}"