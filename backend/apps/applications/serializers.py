from django.utils import timezone
from rest_framework import serializers

from apps.audit_logs.models import AuditLog
from apps.audit_logs.services import log_action
from apps.scholarships.models import Scholarship

from .eligibility_engine import evaluate_application
from .models import Application


# ═══════════════════════════════════════════════════════════════
# STUDENT-VIEW SERIALIZER
# ═══════════════════════════════════════════════════════════════
class ApplicationStudentSerializer(serializers.ModelSerializer):
    scholarship_title = serializers.CharField(source="scholarship.title", read_only=True)
    scholarship_status = serializers.CharField(source="scholarship.status", read_only=True)

    class Meta:
        model = Application
        fields = (
            "id",
            "scholarship",
            "scholarship_title",
            "scholarship_status",
            "applicant_data",
            "eligibility_status",
            "eligibility_results",
            "status",
            "committee_score",
            "submitted_at",
            "updated_at",
        )
        read_only_fields = (
            "eligibility_status",
            "eligibility_results",
            "status",
            "committee_score",
            "submitted_at",
            "updated_at",
        )


# ═══════════════════════════════════════════════════════════════
# CREATE
# ═══════════════════════════════════════════════════════════════
class ApplicationCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = ("scholarship", "applicant_data")

    def validate_scholarship(self, scholarship):
        if scholarship.status != Scholarship.Status.PUBLISHED:
            raise serializers.ValidationError("This scholarship is not open for applications.")
        now = timezone.now()
        if now < scholarship.application_start:
            raise serializers.ValidationError("Application window has not opened yet.")
        if now > scholarship.application_end:
            raise serializers.ValidationError("Application window has closed.")
        return scholarship

    def validate(self, attrs):
        user = self.context["request"].user
        if user.role != "STUDENT":
            raise serializers.ValidationError("Only students can submit applications.")
        if not user.is_university_verified:
            raise serializers.ValidationError(
                "Your university enrollment must be verified before applying."
            )
        if Application.objects.filter(
            student=user, scholarship=attrs["scholarship"]
        ).exists():
            raise serializers.ValidationError(
                "You have already applied for this scholarship."
            )
        return attrs

    def create(self, validated_data):
        request = self.context["request"]
        student = request.user
        application = Application(student=student, **validated_data)

        evaluation = evaluate_application(application)
        application.eligibility_status = evaluation["overall"]
        application.eligibility_results = evaluation
        application.save()

        log_action(
            actor=student,
            action=AuditLog.Action.APPLICATION_SUBMITTED,
            target=application,
            description=f"Applied to {application.scholarship.title}",
            metadata={"eligibility": evaluation["overall"]},
            request=request,
        )

        return application

    def to_representation(self, instance):
        return ApplicationStudentSerializer(instance).data


# ═══════════════════════════════════════════════════════════════
# OFFICER / COMMITTEE REVIEW
# ═══════════════════════════════════════════════════════════════
class ApplicationReviewSerializer(serializers.ModelSerializer):
    student_username = serializers.CharField(source="student.username", read_only=True)
    student_full_name = serializers.SerializerMethodField()
    student_university_id = serializers.CharField(
        source="student.university_id", read_only=True
    )
    student_is_verified = serializers.BooleanField(
        source="student.is_university_verified", read_only=True
    )
    scholarship_title = serializers.CharField(source="scholarship.title", read_only=True)
    reviewed_by_committee_username = serializers.CharField(
        source="reviewed_by_committee.username", read_only=True
    )

    class Meta:
        model = Application
        fields = (
            "id",
            "student",
            "student_username",
            "student_full_name",
            "student_university_id",
            "student_is_verified",
            "scholarship",
            "scholarship_title",
            "applicant_data",
            "eligibility_status",
            "eligibility_results",
            "status",
            "committee_score",
            "committee_notes",
            "reviewed_by_committee",
            "reviewed_by_committee_username",
            "scored_at",
            "submitted_at",
            "updated_at",
        )
        read_only_fields = fields

    def get_student_full_name(self, obj):
        full = f"{obj.student.first_name} {obj.student.last_name}".strip()
        return full or obj.student.username


# ═══════════════════════════════════════════════════════════════
# STATUS UPDATE
# ═══════════════════════════════════════════════════════════════
class ApplicationStatusUpdateSerializer(serializers.Serializer):
    status = serializers.ChoiceField(
        choices=[
            Application.Status.UNDER_REVIEW,
            Application.Status.APPROVED,
            Application.Status.REJECTED,
        ]
    )
    note = serializers.CharField(required=False, allow_blank=True)


# ═══════════════════════════════════════════════════════════════
# SCORING
# ═══════════════════════════════════════════════════════════════
class ApplicationScoreSerializer(serializers.Serializer):
    score = serializers.IntegerField(min_value=1, max_value=10)
    notes = serializers.CharField(required=False, allow_blank=True)