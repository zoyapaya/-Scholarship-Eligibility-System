from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone


# ==========================================
# SCHOLARSHIP MODEL
# ==========================================

class Scholarship(models.Model):

    class Status(models.TextChoices):
        DRAFT = "DRAFT", "Draft"
        PUBLISHED = "PUBLISHED", "Published"
        CLOSED = "CLOSED", "Closed"

    title = models.CharField(max_length=200)

    description = models.TextField()

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    currency = models.CharField(
        max_length=10,
        default="AFN"
    )

    number_of_awards = models.PositiveIntegerField(
        default=1
    )

    application_start = models.DateTimeField()

    application_end = models.DateTimeField()

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="created_scholarships"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    published_at = models.DateTimeField(
        null=True,
        blank=True
    )

    class Meta:
        ordering = ["-created_at"]

    def clean(self):
        if (
            self.application_start
            and self.application_end
            and self.application_end <= self.application_start
        ):
            raise ValidationError(
                "Application end must be after application start."
            )

    def save(self, *args, **kwargs):
        if (
            self.status == self.Status.PUBLISHED
            and not self.published_at
        ):
            self.published_at = timezone.now()

        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


# ==========================================
# ELIGIBILITY CRITERION MODEL
# ==========================================

class EligibilityCriterion(models.Model):

    class DataType(models.TextChoices):
        TEXT = "TEXT", "Text"
        INTEGER = "INTEGER", "Integer"
        DECIMAL = "DECIMAL", "Decimal"
        BOOLEAN = "BOOLEAN", "Yes / No"
        DATE = "DATE", "Date"

    class Operator(models.TextChoices):
        EQUALS = "EQ", "Equals"
        NOT_EQUALS = "NE", "Does not equal"
        GREATER_THAN = "GT", "Greater than"
        GREATER_OR_EQUAL = "GTE", "Greater than or equal"
        LESS_THAN = "LT", "Less than"
        LESS_OR_EQUAL = "LTE", "Less than or equal"
        CONTAINS = "CONTAINS", "Contains"

    scholarship = models.ForeignKey(
        Scholarship,
        on_delete=models.CASCADE,
        related_name="eligibility_criteria"
    )

    field_key = models.SlugField(
        max_length=100
    )

    label = models.CharField(
        max_length=200
    )

    description = models.TextField(
        blank=True
    )

    data_type = models.CharField(
        max_length=20,
        choices=DataType.choices
    )

    operator = models.CharField(
        max_length=20,
        choices=Operator.choices,
        default=Operator.EQUALS
    )

    expected_value = models.JSONField()

    is_mandatory = models.BooleanField(
        default=True
    )

    display_order = models.PositiveIntegerField(
        default=0
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        ordering = ["display_order", "id"]

        constraints = [
            models.UniqueConstraint(
                fields=["scholarship", "field_key"],
                name="unique_scholarship_criterion_key"
            )
        ]

    def __str__(self):
        return f"{self.scholarship.title} - {self.label}"