from rest_framework import permissions


class IsStudent(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "STUDENT"


class IsVerificationOfficer(permissions.BasePermission):
    """Verification officers and admins can review enrollment documents."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in (
            "OFFICER", "ADMIN"
        )


class IsCommittee(permissions.BasePermission):
    """Officers, committee members, and admins can review applications."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in (
            "OFFICER", "COMMITTEE", "ADMIN"
        )


class IsAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "ADMIN"