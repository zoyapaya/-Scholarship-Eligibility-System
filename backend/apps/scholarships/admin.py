from django.contrib import admin
from .models import Scholarship, EligibilityCriterion


@admin.register(Scholarship)
class ScholarshipAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "amount",
        "currency",
        "number_of_awards",
        "status",
        "application_start",
        "application_end",
        "created_at",
    )

    list_filter = (
        "status",
        "currency",
    )

    search_fields = (
        "title",
        "description",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
        "published_at",
    )


@admin.register(EligibilityCriterion)
class EligibilityCriterionAdmin(admin.ModelAdmin):

    list_display = (
        "label",
        "scholarship",
        "data_type",
        "operator",
        "expected_value",
        "is_mandatory",
        "display_order",
        "created_at",
    )

    list_filter = (
        "data_type",
        "operator",
        "is_mandatory",
    )

    search_fields = (
        "label",
        "field_key",
        "scholarship__title",
    )

    ordering = (
        "scholarship",
        "display_order",
    )

    readonly_fields = (
        "created_at",
    )