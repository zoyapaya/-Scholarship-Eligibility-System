from django.db import transaction
from django.utils import timezone
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.permissions import IsStudent, IsVerificationOfficer
from apps.audit_logs.models import AuditLog
from apps.audit_logs.services import log_action
from apps.notifications.services import notify_verification

from .models import VerificationDocument
from .serializers import (
    VerificationDocumentSerializer,
    VerificationReviewSerializer,
    VerificationSubmitSerializer,
)


class SubmitVerificationView(generics.CreateAPIView):
    permission_classes = [permissions.IsAuthenticated, IsStudent]
    serializer_class = VerificationSubmitSerializer

    def create(self, request, *args, **kwargs):
        if request.user.is_university_verified:
            return Response(
                {"detail": "Your enrollment is already verified. No further documents are needed."},
                status=400,
            )
        if VerificationDocument.objects.filter(
            user=request.user, status=VerificationDocument.Status.PENDING
        ).exists():
            return Response(
                {"detail": "You already have a document pending review. Please wait for the officer to review it."},
                status=400,
            )
        return super().create(request, *args, **kwargs)

    def perform_create(self, serializer):
        doc = serializer.save(user=self.request.user)
        log_action(
            actor=self.request.user,
            action=AuditLog.Action.VERIFICATION_SUBMITTED,
            target=doc,
            description=f"Submitted {doc.document_type} for verification",
            request=self.request,
        )


class MyVerificationsView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = VerificationDocumentSerializer

    def get_queryset(self):
        return VerificationDocument.objects.filter(user=self.request.user)


class PendingVerificationsView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated, IsVerificationOfficer]
    serializer_class = VerificationDocumentSerializer

    def get_queryset(self):
        return VerificationDocument.objects.filter(
            status=VerificationDocument.Status.PENDING
        ).select_related("user")


class ApproveVerificationView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsVerificationOfficer]

    @transaction.atomic
    def post(self, request, pk):
        try:
            doc = VerificationDocument.objects.select_related("user").get(pk=pk)
        except VerificationDocument.DoesNotExist:
            return Response({"detail": "Not found"}, status=404)

        if doc.status != VerificationDocument.Status.PENDING:
            return Response(
                {"detail": f"Document already {doc.status.lower()}."},
                status=400,
            )

        doc.status = VerificationDocument.Status.APPROVED
        doc.reviewed_by = request.user
        doc.reviewed_at = timezone.now()
        doc.rejection_reason = ""
        doc.save()

        user = doc.user
        user.is_university_verified = True
        user.save(update_fields=["is_university_verified"])

        log_action(
            actor=request.user,
            action=AuditLog.Action.VERIFICATION_APPROVED,
            target=doc,
            description=f"Approved verification for {user.username}",
            request=request,
        )
        notify_verification(user, approved=True)

        return Response(VerificationDocumentSerializer(doc).data)


class RejectVerificationView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsVerificationOfficer]

    @transaction.atomic
    def post(self, request, pk):
        try:
            doc = VerificationDocument.objects.select_related("user").get(pk=pk)
        except VerificationDocument.DoesNotExist:
            return Response({"detail": "Not found"}, status=404)

        if doc.status != VerificationDocument.Status.PENDING:
            return Response(
                {"detail": f"Document already {doc.status.lower()}."},
                status=400,
            )

        serializer = VerificationReviewSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        doc.status = VerificationDocument.Status.REJECTED
        doc.reviewed_by = request.user
        doc.reviewed_at = timezone.now()
        doc.rejection_reason = serializer.validated_data.get("rejection_reason", "")
        doc.save()

        log_action(
            actor=request.user,
            action=AuditLog.Action.VERIFICATION_REJECTED,
            target=doc,
            description=f"Rejected verification for {doc.user.username}",
            metadata={"reason": doc.rejection_reason},
            request=request,
        )
        notify_verification(doc.user, approved=False, reason=doc.rejection_reason)

        return Response(VerificationDocumentSerializer(doc).data)


class VerificationStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsVerificationOfficer]

    def get(self, request):
        from django.db.models import Count

        rows = VerificationDocument.objects.values("status").annotate(c=Count("id"))
        by_status = {r["status"]: r["c"] for r in rows}

        return Response({
            "total": VerificationDocument.objects.count(),
            "pending": by_status.get("PENDING", 0),
            "approved": by_status.get("APPROVED", 0),
            "rejected": by_status.get("REJECTED", 0),
        })

    