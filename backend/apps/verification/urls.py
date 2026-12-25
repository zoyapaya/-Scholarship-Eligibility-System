from django.urls import path

from .views import (
    ApproveVerificationView,
    MyVerificationsView,
    PendingVerificationsView,
    RejectVerificationView,
    SubmitVerificationView,
    VerificationStatsView,
)

urlpatterns = [
    path("submit/", SubmitVerificationView.as_view(), name="verification-submit"),
    path("me/", MyVerificationsView.as_view(), name="verification-mine"),
    path("pending/", PendingVerificationsView.as_view(), name="verification-pending"),
    path("stats/", VerificationStatsView.as_view(), name="verification-stats"),
    path("<int:pk>/approve/", ApproveVerificationView.as_view(), name="verification-approve"),
    path("<int:pk>/reject/", RejectVerificationView.as_view(), name="verification-reject"),
]