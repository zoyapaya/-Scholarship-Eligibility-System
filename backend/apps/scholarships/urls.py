from django.urls import path

from .views import (
    ScholarshipListCreateView,
    ScholarshipDetailView,
)

urlpatterns = [
    path("", ScholarshipListCreateView.as_view(), name="scholarship-list-create"),

    path("<int:pk>/", ScholarshipDetailView.as_view(), name="scholarship-detail"),
]