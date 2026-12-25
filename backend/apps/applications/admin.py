from django.contrib import admin

# Register your models here.
from django.contrib import admin

from .models import Application


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = (
        "student",
        "scholarship",
        "status",
        "eligibility_status",
        "submitted_at",
    )
    list_filter = ("status", "eligibility_status", "scholarship")
    search_fields = ("student__username", "student__university_id", "scholarship__title")
    readonly_fields = ("submitted_at", "updated_at", "eligibility_results")