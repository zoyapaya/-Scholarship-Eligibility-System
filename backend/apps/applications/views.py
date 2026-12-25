from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.permissions import IsCommittee, IsStudent
from apps.audit_logs.models import AuditLog
from apps.audit_logs.services import log_action
from apps.notifications.services import notify_application_status

from .eligibility_engine import evaluate_application
from .models import Application
from .serializers import (
    ApplicationCreateSerializer,
    ApplicationReviewSerializer,
    ApplicationScoreSerializer,
    ApplicationStatusUpdateSerializer,
    ApplicationStudentSerializer,
)


class CreateApplicationView(generics.CreateAPIView):
    permission_classes = [permissions.IsAuthenticated, IsStudent]
    serializer_class = ApplicationCreateSerializer


class MyApplicationsView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated, IsStudent]
    serializer_class = ApplicationStudentSerializer

    def get_queryset(self):
        return Application.objects.filter(student=self.request.user).select_related(
            "scholarship"
        )


class ApplicationDetailView(generics.RetrieveAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ApplicationStudentSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role in ("OFFICER", "COMMITTEE", "ADMIN"):
            return Application.objects.select_related("student", "scholarship")
        return Application.objects.filter(student=user).select_related("scholarship")


class ApplicationReviewListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated, IsCommittee]
    serializer_class = ApplicationReviewSerializer

    def get_queryset(self):
        qs = (
            Application.objects
            .select_related("student", "scholarship", "reviewed_by_committee")
            .all()
        )
        status_filter = self.request.query_params.get("status")
        if status_filter:
            qs = qs.filter(status=status_filter)
        eligibility = self.request.query_params.get("eligibility_status")
        if eligibility:
            qs = qs.filter(eligibility_status=eligibility)
        return qs


class ReevaluateApplicationView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsCommittee]

    def post(self, request, pk):
        application = get_object_or_404(Application, pk=pk)
        evaluation = evaluate_application(application)
        application.eligibility_status = evaluation["overall"]
        application.eligibility_results = evaluation
        application.save(update_fields=["eligibility_status", "eligibility_results"])

        log_action(
            actor=request.user,
            action=AuditLog.Action.APPLICATION_REEVALUATED,
            target=application,
            description=f"Re-evaluated: {evaluation['overall']}",
            request=request,
        )
        return Response(ApplicationReviewSerializer(application).data)


class UpdateApplicationStatusView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsCommittee]

    @transaction.atomic
    def post(self, request, pk):
        application = get_object_or_404(
            Application.objects.select_related("student", "scholarship"), pk=pk
        )
        serializer = ApplicationStatusUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        new_status = serializer.validated_data["status"]

        if (
            application.eligibility_status != "ELIGIBLE"
            and new_status == Application.Status.APPROVED
        ):
            return Response(
                {"detail": "Cannot approve an ineligible application."},
                status=400,
            )

        if (
            not application.student.is_university_verified
            and new_status == Application.Status.APPROVED
        ):
            return Response(
                {"detail": "Cannot approve an application from an unverified student."},
                status=400,
            )

        old_status = application.status
        application.status = new_status
        application.save(update_fields=["status"])

        log_action(
            actor=request.user,
            action=AuditLog.Action.APPLICATION_STATUS_CHANGED,
            target=application,
            description=f"Status {old_status} → {new_status}",
            metadata={"old": old_status, "new": new_status},
            request=request,
        )
        notify_application_status(application.student, application, new_status)

        return Response(ApplicationReviewSerializer(application).data)


class ScoreApplicationView(APIView):
    """
    Score an application 1–10 with notes. Only committee members and admins
    can score. Officers can view the score but not edit it.
    """
    permission_classes = [permissions.IsAuthenticated]

    @transaction.atomic
    def post(self, request, pk):
        user = request.user
        if user.role not in ("COMMITTEE", "ADMIN"):
            return Response(
                {"detail": "Only committee members and admins can score applications."},
                status=403,
            )

        application = get_object_or_404(
            Application.objects.select_related("student", "scholarship"), pk=pk
        )

        serializer = ApplicationScoreSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        old_score = application.committee_score
        application.committee_score = serializer.validated_data["score"]
        application.committee_notes = serializer.validated_data.get("notes", "")
        application.reviewed_by_committee = user
        application.scored_at = timezone.now()
        application.save(
            update_fields=[
                "committee_score",
                "committee_notes",
                "reviewed_by_committee",
                "scored_at",
            ]
        )

        log_action(
            actor=user,
            action=AuditLog.Action.APPLICATION_SCORED,
            target=application,
            description=(
                f"Scored {application.committee_score}/10"
                if old_score is None
                else f"Updated score {old_score}→{application.committee_score}/10"
            ),
            metadata={
                "old_score": old_score,
                "new_score": application.committee_score,
                "notes": application.committee_notes,
            },
            request=request,
        )

        return Response(ApplicationReviewSerializer(application).data)


class ApplicationStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsCommittee]

    def get(self, request):
        from django.db.models import Avg, Count

        rows = Application.objects.values("status").annotate(c=Count("id"))
        by_status = {r["status"]: r["c"] for r in rows}

        avg_score = (
            Application.objects
            .filter(committee_score__isnull=False)
            .aggregate(avg=Avg("committee_score"))
            .get("avg")
        )

        return Response({
            "total": Application.objects.count(),
            "submitted": by_status.get("SUBMITTED", 0),
            "under_review": by_status.get("UNDER_REVIEW", 0),
            "approved": by_status.get("APPROVED", 0),
            "rejected": by_status.get("REJECTED", 0),
            "eligible": Application.objects.filter(eligibility_status="ELIGIBLE").count(),
            "not_eligible": Application.objects.filter(eligibility_status="NOT_ELIGIBLE").count(),
            "scored": Application.objects.filter(committee_score__isnull=False).count(),
            "avg_score": round(avg_score, 1) if avg_score else None,
        })