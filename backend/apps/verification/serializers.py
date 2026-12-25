from rest_framework import serializers

from .models import VerificationDocument


class VerificationDocumentSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source="user.username", read_only=True)
    user_full_name = serializers.SerializerMethodField()
    user_university_id = serializers.CharField(
        source="user.university_id", read_only=True
    )
    reviewed_by_username = serializers.CharField(
        source="reviewed_by.username", read_only=True
    )

    class Meta:
        model = VerificationDocument
        fields = (
            "id",
            "user",
            "user_username",
            "user_full_name",
            "user_university_id",
            "document_type",
            "file",
            "status",
            "reviewed_by",
            "reviewed_by_username",
            "reviewed_at",
            "rejection_reason",
            "created_at",
            "updated_at",
        )
        read_only_fields = (
            "user",
            "status",
            "reviewed_by",
            "reviewed_at",
            "rejection_reason",
        )

    def get_user_full_name(self, obj):
        full = f"{obj.user.first_name} {obj.user.last_name}".strip()
        return full or obj.user.username


class VerificationSubmitSerializer(serializers.ModelSerializer):
    class Meta:
        model = VerificationDocument
        fields = ("document_type", "file")


class VerificationReviewSerializer(serializers.Serializer):
    rejection_reason = serializers.CharField(required=False, allow_blank=True)