from django.contrib import admin

# Register your models here.
from django.contrib import admin

from .models import VerificationDocument


@admin.register(VerificationDocument)
class VerificationDocumentAdmin(admin.ModelAdmin):
    list_display = ("user", "document_type", "status", "reviewed_by", "created_at")
    list_filter = ("status", "document_type")
    search_fields = ("user__username", "user__email", "user__university_id")
    readonly_fields = ("reviewed_at", "created_at", "updated_at")