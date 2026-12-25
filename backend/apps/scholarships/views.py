from rest_framework import generics, permissions
from rest_framework.exceptions import PermissionDenied

from .models import Scholarship
from .serializers import ScholarshipSerializer


class IsOfficerOrAdmin(permissions.BasePermission):
    """
    Only university officers and administrators can manage scholarships.
    """

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False

        return request.user.role in ["OFFICER", "ADMIN"]


class ScholarshipListCreateView(generics.ListCreateAPIView):
    serializer_class = ScholarshipSerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsOfficerOrAdmin()]

        return [permissions.AllowAny()]

    def get_queryset(self):
        queryset = Scholarship.objects.all().order_by("-created_at")

        # Public users and students can only see published scholarships.
        if not (
            self.request.user.is_authenticated
            and self.request.user.role in ["OFFICER", "ADMIN"]
        ):
            queryset = queryset.filter(status="PUBLISHED")

        return queryset

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class ScholarshipDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = ScholarshipSerializer

    def get_permissions(self):
        if self.request.method in ["PUT", "PATCH"]:
            return [IsOfficerOrAdmin()]

        return [permissions.AllowAny()]

    def get_queryset(self):
        queryset = Scholarship.objects.all()

        if not (
            self.request.user.is_authenticated
            and self.request.user.role in ["OFFICER", "ADMIN"]
        ):
            queryset = queryset.filter(status="PUBLISHED")

        return queryset

    def perform_update(self, serializer):
        serializer.save()