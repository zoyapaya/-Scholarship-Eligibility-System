from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = (
        "username",
        "email",
        "role",
        "university_id",
        "is_university_verified",
        "is_staff",
    )
    list_filter = ("role", "is_university_verified", "is_staff")
    search_fields = ("username", "email", "university_id")

    fieldsets = UserAdmin.fieldsets + (
        (
            "Scholarship system details",
            {
                "fields": (
                    "role",
                    "university_id",
                    "is_university_verified",
                    "preferred_language",
                )
            },
        ),
    )